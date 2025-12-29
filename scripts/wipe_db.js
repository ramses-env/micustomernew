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

async function wipeDatabase() {
  console.log("Starting database wipe...");

  const connectionConfig = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  };

  let connection;
  try {
    console.log("Connecting to database...");
    connection = await mysql.createConnection(connectionConfig);
    console.log("Connected to " + process.env.DB_DATABASE);

    // Disable foreign key checks
    await connection.query("SET FOREIGN_KEY_CHECKS = 0");
    console.log("Foreign key checks disabled.");

    // Get all tables
    const [tables] = await connection.query("SHOW TABLES");
    if (tables.length === 0) {
      console.log("Database is already empty.");
    } else {
      console.log(`Found ${tables.length} tables. Dropping...`);

      for (const row of tables) {
        const tableName = Object.values(row)[0];
        console.log(`Dropping table: ${tableName}`);
        await connection.query(`DROP TABLE IF EXISTS \`${tableName}\``);
      }
      console.log("All tables dropped successfully.");
    }

    // Re-enable foreign key checks
    await connection.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log("Foreign key checks enabled.");
  } catch (err) {
    await logError(`Wipe failed: ${err.message}`, err);
  } finally {
    if (connection) {
      await connection.end();
      console.log("Connection closed.");
    }
  }
}

async function askForConfirmation() {
  if (!process.env.TOKEN_MAESTRO) {
    console.error("Error: TOKEN_MAESTRO is not defined in .env file.");
    return false;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(
      "Are you sure you want to DELETE ALL TABLES in the database? (y/n) ",
      (answer) => {
        if (answer.toLowerCase() !== "y") {
          rl.close();
          console.log("Operation cancelled.");
          resolve(false);
          return;
        }

        rl.question(
          "⚠️  DANGER: Please enter the MASTER TOKEN to confirm: ",
          (token) => {
            rl.close();
            if (token.trim() === process.env.TOKEN_MAESTRO) {
              resolve(true);
            } else {
              console.log("❌ Invalid token. Operation cancelled.");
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
  const confirmed = await askForConfirmation();
  if (confirmed) {
    await wipeDatabase();
  }
})();
