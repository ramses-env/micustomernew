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
  if (!error || !error.code) return "Unknown error type.";

  switch (error.code) {
    case "ECONNREFUSED":
      return "Connection refused. Check if the database server is running, and host/port match .env.";
    case "ER_ACCESS_DENIED_ERROR":
      return "Access denied. Check DB_USERNAME and DB_PASSWORD in .env.";
    case "ER_BAD_DB_ERROR":
      return `Database '${process.env.DB_DATABASE}' does not exist. Please create it first.`;
    case "ER_PARSE_ERROR":
      return "SQL syntax error in the dump file. Check for compatibility issues.";
    case "ENOENT":
      return "File not found. Check if base_datos/base_datos.sql exists.";
    default:
      return `Database error code: ${error.code}. Check MySQL documentation.`;
  }
}

async function migrate() {
  console.log("Starting migration...");
  console.log(`Reading SQL file from: ${SQL_FILE}`);

  let sqlContent;
  try {
    sqlContent = await fs.readFile(SQL_FILE, "utf8");
  } catch (err) {
    const analysis = analyzeError(err);
    await logError(`Error reading SQL file: ${analysis}`, err);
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
    console.log("Connecting to database...");
    connection = await mysql.createConnection(connectionConfig);
    console.log("Connected.");

    // Disable foreign key checks to prevent constraint errors during import
    await connection.query("SET FOREIGN_KEY_CHECKS = 0");
    console.log("Foreign key checks disabled.");

    // Robust parsing handling DELIMITER
    const lines = sqlContent.split(/\r?\n/);
    let currentDelimiter = ";";
    let currentStatement = "";
    let statementCount = 0;

    console.log("Parsing and executing SQL commands...");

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
              console.log(`Executed ${statementCount} statements...`);
            }
          } catch (err) {
            const analysis = analyzeError(err);
            await logError(
              `Error executing statement #${
                statementCount + 1
              }: ${analysis}\nFragment: ${statementToExecute.substring(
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
      `Migration completed successfully. Executed ${statementCount} statements.`
    );

    // --- SEEDING MIGRATIONS TABLE ---
    console.log(`Reading seed file from: ${SEED_FILE}`);
    let seedContent;
    try {
      seedContent = await fs.readFile(SEED_FILE, "utf8");
      const seedLines = seedContent.split(/\r?\n/);
      let seedStatement = "";
      let seedCount = 0;

      console.log("Seeding migrations table...");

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
        `Seeding completed. Executed ${seedCount} insert statements.`
      );
    } catch (err) {
      console.error(`Warning: Failed to seed migrations table. ${err.message}`);
      // Non-critical
    }

    // Re-enable foreign key checks
    await connection.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log("Foreign key checks enabled.");
  } catch (err) {
    const analysis = analyzeError(err);
    await logError(`Migration failed: ${analysis}`, err);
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
      "Are you sure you want to OVERWRITE the database tables? (y/n) ",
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
    await migrate();
  }
})();
