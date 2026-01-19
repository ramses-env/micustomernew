import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline";

// Simular __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const phpPath = path.join(__dirname, "..", "php_8.4", "php.exe");
const artisanPath = path.join(__dirname, "..", "artisan");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese el puerto (default 8000): ", (inputPort) => {
  const port = inputPort.trim() || "8000";
  rl.close();

  console.log(`Iniciando servidor en el puerto ${port}...`);

  const args = [artisanPath, "serve", `--port=${port}`];

  const php = spawn(phpPath, args, {
    stdio: "inherit",
    shell: false
  });

  php.on("error", (err) => {
    console.error("Error al ejecutar PHP:", err);
  });
});
