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

async function logError(message, error) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\nDetalles: ${
    error?.stack || error
  }\n\n`;
  console.error(message);
  if (error) console.error(error);
  try {
    await fs.appendFile(LOG_FILE, logMessage);
  } catch (fsError) {
    console.error("Falló la escritura en el archivo log:", fsError);
  }
}

async function wipeDatabase() {
  console.log("Iniciando borrado de base de datos...");

  const connectionConfig = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  };

  let connection;
  try {
    console.log("Conectando a la base de datos...");
    connection = await mysql.createConnection(connectionConfig);
    console.log("Conectado a " + process.env.DB_DATABASE);

    // Disable foreign key checks
    await connection.query("SET FOREIGN_KEY_CHECKS = 0");
    console.log("Comprobación de claves foráneas desactivada.");

    // Get all tables
    const [tables] = await connection.query("SHOW TABLES");
    if (tables.length === 0) {
      console.log("La base de datos ya está vacía.");
    } else {
      console.log(`Se encontraron ${tables.length} tablas. Borrando...`);

      for (const row of tables) {
        const tableName = Object.values(row)[0];
        console.log(`Borrando tabla: ${tableName}`);
        await connection.query(`DROP TABLE IF EXISTS \`${tableName}\``);
      }
      console.log("Todas las tablas borradas exitosamente.");
    }

    // Re-enable foreign key checks
    await connection.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log("Comprobación de claves foráneas activada.");
  } catch (err) {
    await logError(`Fallo el borrado: ${err.message}`, err);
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
      "¿Estás seguro que quieres BORRAR TODAS LAS TABLAS de la base de datos? (s/n) ",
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
    await wipeDatabase();
  }
})();
