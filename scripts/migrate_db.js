import mysql from "mysql2/promise";
import dotenv from "dotenv";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");

const LOG_FILE = path.join(projectRoot, "log.txt");
const SQL_FILE = path.join(projectRoot, "base_datos", "base_datos.sql");
const SEED_FILE = path.join(projectRoot, "base_datos", "migrations_seed.sql");

async function logError(message, error) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\nDetails: ${
    error?.stack || error
  }\n\n`;
  console.error(message);
  if (error) console.error(error);
  try {
    await fs.appendFile(LOG_FILE, logMessage);
  } catch (fsError) {
    console.error("Failed to write to log file:", fsError);
  }
}

function analyzeError(error) {
// function analyzeError(error) {
//   if (!error || !error.code) return "Tipo de error desconocido.";
//
//   switch (error.code) {
//     case "ECONNREFUSED":
//       return "Conexión rechazada. Verifique si el servidor de base de datos funciona y si el host/puerto coinciden con el .env.";
//     case "ER_ACCESS_DENIED_ERROR":
//       return "Acceso denegado. Verifique DB_USERNAME y DB_PASSWORD en el .env.";
//     case "ER_BAD_DB_ERROR":
//       return `La base de datos '${process.env.DB_DATABASE}' no existe. Por favor créela primero.`;
//     case "ER_PARSE_ERROR":
//       return "Error de sintaxis SQL en el archivo de volcado. Verifique problemas de compatibilidad.";
//     case "ENOENT":
//       return "Archivo no encontrado. Verifique si existe base_datos/base_datos.sql.";
//     default:
//       return `Código de error de base de datos: ${error.code}. Consulte la documentación de MySQL.`;
//   }
// }
  if (!error || !error.code) return "Tipo de error desconocido.";

  switch (error.code) {
    case "ECONNREFUSED":
      return "Conexión rechazada. Verifique si el servidor de base de datos funciona y si el host/puerto coinciden con el .env.";
    case "ER_ACCESS_DENIED_ERROR":
      return "Acceso denegado. Verifique DB_USERNAME y DB_PASSWORD en el .env.";
    case "ER_BAD_DB_ERROR":
      return `La base de datos '${process.env.DB_DATABASE}' no existe. Por favor créela primero.`;
    case "ER_PARSE_ERROR":
      return "Error de sintaxis SQL en el archivo de volcado. Verifique problemas de compatibilidad.";
    case "ENOENT":
      return "Archivo no encontrado. Verifique si existe base_datos/base_datos.sql.";
    default:
      return `Código de error de base de datos: ${error.code}. Consulte la documentación de MySQL.`;
  }
}

async function migrate() {
  console.log("Iniciando migración...");
  console.log(`Leyendo archivo SQL de: ${SQL_FILE}`);

  let sqlContent;
  try {
    sqlContent = await fs.readFile(SQL_FILE, "utf8");
  } catch (err) {
    const analysis = analyzeError(err);
    await logError(`Error leyendo archivo SQL: ${analysis}`, err);
    return;
  }

  const connectionConfig = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    multipleStatements: true,
  };

  let connection;
  try {
    console.log("Conectando a la base de datos...");
    connection = await mysql.createConnection(connectionConfig);
    console.log("Conectado.");

    // Disable foreign key checks to prevent constraint errors during import
    await connection.query("SET FOREIGN_KEY_CHECKS = 0");
    console.log("Comprobación de claves foráneas desactivada.");

    // Robust parsing handling DELIMITER
    const lines = sqlContent.split(/\r?\n/);
    let currentDelimiter = ";";
    let currentStatement = "";
    let statementCount = 0;

    console.log("Analizando y ejecutando comandos SQL...");

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line.startsWith("--") || line.startsWith("/*")) {
        continue; // Skip comment lines
      }

      if (line.toUpperCase().startsWith("DELIMITER ")) {
        currentDelimiter = line.split(" ")[1].trim();
        continue;
      }

      if (currentStatement.length > 0) {
        currentStatement += "\n" + lines[i]; // Preserve original line for formatting (avoid joining with just space if inside quotes)
      } else {
        currentStatement = lines[i];
      }

      // Check if statement ends with delimiter
      // We check trimmed currentStatement ending, or original line ending?
      // Usually the delimiter is at the end of the line.
      // Using a simple check on the line end.
      if (lines[i].trim().endsWith(currentDelimiter)) {
        // Remove delimiter from end
        let statementToExecute = currentStatement.trim();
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
              console.log(`Ejecutadas ${statementCount} sentencias...`);
            }
          } catch (err) {
            const analysis = analyzeError(err);
            await logError(
              `Error ejecutando sentencia #${
                statementCount + 1
              }: ${analysis}\nFragmento: ${statementToExecute.substring(
                0,
                100
              )}...`,
              err
            );
            // For triggers, if one fails, it might be critical.
            throw err;
          }
        }
        currentStatement = "";
      }
    }

    console.log(
      `Migración completada exitosamente. Se ejecutaron ${statementCount} sentencias.`
    );

    // --- SEEDING MIGRATIONS TABLE ---
    console.log(`Leyendo archivo de semillas de: ${SEED_FILE}`);
    let seedContent;
    try {
      seedContent = await fs.readFile(SEED_FILE, "utf8");
      const seedLines = seedContent.split(/\r?\n/);
      let seedStatement = "";
      let seedCount = 0;

      console.log("Sembrando tabla de migraciones...");

      for (let i = 0; i < seedLines.length; i++) {
        const line = seedLines[i].trim();
        if (line.startsWith("--") || line.startsWith("/*") || line === "")
          continue;

        seedStatement += " " + line;

        if (line.endsWith(";")) {
          await connection.query(seedStatement);
          seedCount++;
          seedStatement = "";
        }
      }
      console.log(
        `Sembrado completado. Se ejecutaron ${seedCount} sentencias de inserción.`
      );
    } catch (err) {
      console.error(`Advertencia: Falló el sembrado de la tabla de migraciones. ${err.message}`);
      // Non-critical
    }

    // Re-enable foreign key checks
    await connection.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log("Comprobación de claves foráneas activada.");
  } catch (err) {
    const analysis = analyzeError(err);
    await logError(`Falló la migración: ${analysis}`, err);
  } finally {
    if (connection) {
      await connection.end();
      console.log("Conexión cerrada.");
    }
  }
}

async function askForConfirmation() {
  if (!process.env.TOKEN_MAESTRO) {
    console.error("Error: TOKEN_MAESTRO no está definido en el archivo .env.");
    return false;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(
      "¿Estás seguro que quieres SOBRESCRIBIR las tablas de la base de datos? (s/n) ",
      (answer) => {
        if (answer.toLowerCase() !== "s") {
          rl.close();
          console.log("Operación cancelada.");
          resolve(false);
          return;
        }

        rl.question(
          "⚠️  PELIGRO: Por favor ingresa el TOKEN MAESTRO para confirmar: ",
          (token) => {
            rl.close();
            if (token.trim() === process.env.TOKEN_MAESTRO) {
              resolve(true);
            } else {
              console.log("❌ Token inválido. Operación cancelada.");
              resolve(false);
            }
          }
        );
      }
    );
  });
}

// Execute logic
(async () => {
  if (process.env.APP_ENV === 'production') {
      console.error("\n⛔ ERROR FATAL: Este script está BLOQUEADO en entornos de producción.");
      console.error("   Para ejecutar esto, debes estar en un entorno local o de pruebas.\n");
      process.exit(1);
  }

  const confirmed = await askForConfirmation();
  if (confirmed) {
    await migrate();
  }
})();
