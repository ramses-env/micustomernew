import mysqldump from "mysqldump";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline";
import crypto from "crypto";
import zlib from "zlib";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");
const backupDir = path.join(projectRoot, "base_datos", "respaldos");

// Configuración de la base de datos
const dbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_DATABASE || "imperial_db",
  multipleStatements: true, // Necesario para restaurar scripts SQL
};

// Asegurar directorio
if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

/* ==================================================================================
   FUNCIONES AUXILIARES
   ================================================================================== */
function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function verifyMasterToken() {
  if (!process.env.TOKEN_MAESTRO) {
    console.error(
      "❌ Error: TOKEN_MAESTRO no está definido en el archivo .env."
    );
    return false;
  }
  const token = await askQuestion(
    "\n⚠️  PELIGRO: Ingresa el TOKEN MAESTRO para confirmar: "
  );
  if (token.trim() === process.env.TOKEN_MAESTRO) {
    return true;
  }
  console.log("❌ Token inválido. Operación cancelada.");
  return false;
}

/* ==================================================================================
   LOGICA DE ENCRIPTACION
   ================================================================================== */
/* ==================================================================================
   LOGICA DE ENCRIPTACION
   ================================================================================== */
function encrypt(buffer, password) {
  const algorithm = "aes-256-cbc";
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(16);
  const key = crypto.scryptSync(password, salt, 32);
  const cipher = crypto.createCipheriv(algorithm, key, iv);

  // Cifrar el buffer
  const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);

  // Retornar: Salt(16) + IV(16) + ContenidoCifrado(...)
  return Buffer.concat([salt, iv, encrypted]);
}

function decrypt(buffer, password) {
  const algorithm = "aes-256-cbc";

  // Validar longitud mínima (16 salt + 16 iv)
  if (buffer.length < 32)
    throw new Error("Archivo corrupto o demasiado corto.");

  const salt = buffer.subarray(0, 16);
  const iv = buffer.subarray(16, 32);
  const encrypted = buffer.subarray(32);

  const key = crypto.scryptSync(password, salt, 32);
  const decipher = crypto.createDecipheriv(algorithm, key, iv);

  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);
  return decrypted;
}

/* ==================================================================================
   LOGICA DE BACKUP
   ================================================================================== */
async function createBackup() {
  console.log(`\n⏳ Preparando respaldo de: ${dbConfig.database}...`);

  // Preguntar por encriptación
  const encryptAnswer = await askQuestion(
    "🔒 ¿Deseas cifrar el respaldo con contraseña? (s/n): "
  );
  const doEncrypt = encryptAnswer.toLowerCase().trim() === "s";
  let password = null;

  if (doEncrypt) {
    while (!password) {
      const p1 = await askQuestion("🔑 Ingresa la contraseña de cifrado: ");
      const p2 = await askQuestion("🔑 Confirma la contraseña: ");
      if (p1 === p2 && p1.length > 0) {
        password = p1;
      } else {
        console.log(
          "❌ Las contraseñas no coinciden o están vacías. Intenta de nuevo."
        );
      }
    }
  }

  const now = new Date();
  const dateStr = now.toISOString().split("T")[0]; // YYYY-MM-DD
  const timeStr = now.toTimeString().split(" ")[0].replace(/:/g, "-"); // HH-mm-ss

  let filename = `${dateStr}_${timeStr}.sql`;
  if (doEncrypt) filename += ".enc";

  const finalPath = path.join(backupDir, filename);
  // Archivo temporal para el volcado sql plano (si se va a encriptar)
  const tempPath = doEncrypt
    ? path.join(backupDir, `temp_${Date.now()}.sql`)
    : finalPath;

  console.log(`\n⏳ Generando volcado SQL...`);

  try {
    await mysqldump({
      connection: {
        host: dbConfig.host,
        port: dbConfig.port,
        user: dbConfig.user,
        password: dbConfig.password,
        database: dbConfig.database,
      },
      dumpToFile: tempPath,
      compressFile: false,
    });

    if (doEncrypt) {
      console.log(`🔐 Comprimiendo y Cifrando archivo...`);
      // Leer archivo como Buffer (raw)
      const rawBuffer = fs.readFileSync(tempPath);

      // 1. Comprimir con Gzip
      const compressedBuffer = zlib.gzipSync(rawBuffer);

      // 2. Encriptar el buffer comprimido
      const encryptedBuffer = encrypt(compressedBuffer, password);

      fs.writeFileSync(finalPath, encryptedBuffer);

      // Eliminar archivo temporal
      if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
    }

    console.log(`✅ Respaldo COMPLETO exitosamente!`);
    console.log(`📄 Archivo: ${filename}`);
    if (doEncrypt) console.log(`🔒 Estado: CIFRADO (No olvides tu contraseña)`);
  } catch (error) {
    console.error(`❌ Error al crear el respaldo: ${error.message}`);
    // Limpieza
    if (doEncrypt && fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
    if (fs.existsSync(finalPath)) {
      const stats = fs.statSync(finalPath);
      if (stats.size === 0) fs.unlinkSync(finalPath);
    }
  }
}

/* ==================================================================================
   LOGICA DE RESTAURACION
   ================================================================================== */
async function restoreBackup() {
  // 1. Listar backups disponibles
  const files = fs
    .readdirSync(backupDir)
    .filter((f) => f.endsWith(".sql") || f.endsWith(".enc"));

  if (files.length === 0) {
    console.log("⚠️  No hay respaldos disponibles en base_datos/respaldos/.");
    return;
  }

  // Ordenar del más reciente al más antiguo
  files.sort().reverse();

  console.log("\n📂 Respaldos Disponibles:");
  files.forEach((file, index) => {
    console.log(`   [${index + 1}] ${file}`);
  });
  console.log(`   [0] Cancelar`);

  const selection = await askQuestion(
    "\nSelecciona el número del archivo a restaurar: "
  );
  const index = parseInt(selection) - 1;

  if (isNaN(index) || index < 0 || index >= files.length) {
    console.log("Operación cancelada.");
    return;
  }

  const selectedFile = files[index];
  const fullPath = path.join(backupDir, selectedFile);

  // 2. Confirmación de seguridad
  console.log(
    `\n🚨 ¡ADVERTENCIA! Vas a restaurar la base de datos desde: ${selectedFile}`
  );
  console.log("Esta acción ELIMINARÁ Y SOBRESCRIBIRÁ los datos actuales.");
  const confirm = await askQuestion("¿Estás seguro? (s/n): ");

  if (confirm.toLowerCase() !== "s") {
    console.log("Cancelado.");
    return;
  }

  if (!(await verifyMasterToken())) return;

  // 3. Limpiar Base de Datos (Wipe) antes de restaurar
  console.log("\n🧹 Limpiando base de datos actual...");
  let connectionWipe;
  try {
    connectionWipe = await mysql.createConnection(dbConfig);
    await connectionWipe.query("SET FOREIGN_KEY_CHECKS = 0");
    const [tables] = await connectionWipe.query("SHOW TABLES");
    for (const row of tables) {
      const tableName = Object.values(row)[0];
      await connectionWipe.query(`DROP TABLE IF EXISTS \`${tableName}\``);
    }
    await connectionWipe.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log("✅ Base de datos limpiada correctamente.");
  } catch (err) {
    console.error("❌ Error al limpiar la BD:", err);
    if (connectionWipe) await connectionWipe.end();
    return;
  } finally {
    if (connectionWipe) await connectionWipe.end();
  }

  // 4. Ejecutar restauración
  console.log(`\n🚀 Restaurando desde ${selectedFile}...`);

  let connection;
  try {
    let sqlContent;

    // Detectar si es encriptado
    // Detectar si es encriptado
    if (selectedFile.endsWith(".enc")) {
      const password = await askQuestion(
        "🔑 Archivo CIFRADO. Ingresa la contraseña para desbloquear: "
      );
      console.log("🔓 Descifrando y descomprimiendo...");
      try {
        const fileContent = fs.readFileSync(fullPath); // Leer como Buffer
        const decryptedBuffer = decrypt(fileContent, password);

        // Descomprimir
        const decompressedBuffer = zlib.gunzipSync(decryptedBuffer);
        sqlContent = decompressedBuffer.toString("utf8");
      } catch (e) {
        console.error(e);
        throw new Error(
          "Contraseña incorrecta, archivo corrupto o formato incompatible."
        );
      }
    } else {
      sqlContent = fs.readFileSync(fullPath, "utf8");
    }

    connection = await mysql.createConnection(dbConfig);
    await connection.query("SET FOREIGN_KEY_CHECKS = 0"); // Desactivar FK

    console.log("Ejecutando sentencias SQL (procesando por bloques)...");

    // Lógica robusta de parsing para evitar ECONNRESET por paquetes grandes
    const lines = sqlContent.split(/\r?\n/);
    let currentDelimiter = ";";
    let currentStatement = "";
    let statementCount = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line.startsWith("--") || line.startsWith("/*") || line === "") {
        continue; // Saltar comentarios y líneas vacías
      }

      if (line.toUpperCase().startsWith("DELIMITER ")) {
        currentDelimiter = line.split(" ")[1].trim();
        continue;
      }

      if (currentStatement.length > 0) {
        currentStatement += "\n" + lines[i];
      } else {
        currentStatement = lines[i];
      }

      if (lines[i].trim().endsWith(currentDelimiter)) {
        let statementToExecute = currentStatement.trim();

        // Remover delimitador del final
        if (statementToExecute.endsWith(currentDelimiter)) {
          statementToExecute = statementToExecute
            .slice(0, -currentDelimiter.length)
            .trim();
        }

        if (statementToExecute.length > 0) {
          try {
            await connection.query(statementToExecute);
            statementCount++;
            if (statementCount % 100 === 0) {
              process.stdout.write(
                `\rProcesadas ${statementCount} sentencias...`
              );
            }
          } catch (err) {
            console.error(
              `\n❌ Error en sentencia #${statementCount + 1}: ${err.message}`
            );
          }
        }
        currentStatement = "";
      }
    }

    console.log(
      `\n✅ Restauración completada. Se ejecutaron ${statementCount} sentencias.`
    );
    await connection.query("SET FOREIGN_KEY_CHECKS = 1"); // Reactivar FK
  } catch (error) {
    console.error(`❌ Error durante la restauración: ${error.message}`);
  } finally {
    if (connection) await connection.end();
  }
}

/* ==================================================================================
   MENU PRINCIPAL
   ================================================================================== */
async function mainMenu() {
  console.clear();
  console.log("=========================================");
  console.log("   GESTOR DE BASE DE DATOS (Node.js)     ");
  console.log("=========================================");
  console.log("1. 💾 Crear Respaldo (Backup)");
  console.log("2. ♻️  Restaurar desde Respaldo");
  console.log("3. ❌ Salir");
  console.log("-----------------------------------------");

  const answer = await askQuestion("Elige una opción (1-3): ");

  switch (answer) {
    case "1":
      await createBackup();
      break;
    case "2":
      await restoreBackup();
      break;
    case "3":
      console.log("Adiós.");
      rl.close();
      process.exit(0);
      break;
    default:
      console.log("Opción no válida.");
      break;
  }

  if (answer !== "3") {
    await askQuestion("\nPresiona ENTER para volver al menú...");
    mainMenu();
  }
}

// Iniciar
if (process.env.APP_ENV === "production") {
  // Permitir SOLO respaldos en producción si se usa el flag, pero bloquear el menú interactivo que permite restauración
  if (process.argv.includes("--backup")) {
    // Continuar a la lógica de backup automático
  } else {
    console.error(
      "\n⛔ ERROR FATAL: El modo interactivo de este script está BLOQUEADO en entornos de producción."
    );
    console.error(
      "   Para realizar un respaldo automático, usa: node scripts/db_manager.js --backup\n"
    );
    process.exit(1);
  }
}

if (process.argv.includes("--backup")) {
  createBackup().then(() => {
    process.exit(0);
  });
} else {
  mainMenu();
}
