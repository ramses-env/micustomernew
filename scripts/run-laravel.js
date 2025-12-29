import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

// Simular __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const phpPath = path.join(__dirname, "..", "php_8.4", "php.exe");
const artisanPath = path.join(__dirname, "..", "artisan");

const args = [artisanPath, "serve"];

const php = spawn(phpPath, args, {
  stdio: "inherit",
  shell: false
});

php.on("error", (err) => {
  console.error("Error al ejecutar PHP:", err);
});
