import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import https from "https";

// Simular __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const phpPath = path.join(__dirname, "..", "php_8.4", "php.exe");
const composerPath = path.join(__dirname, "..", "composer.phar");
const projectRoot = path.join(__dirname, "..");

// Argumentos pasados al script (ej: install, update, require package/name)
const args = process.argv.slice(2);

async function downloadComposer() {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(composerPath);
        console.log("Descargando composer.phar...");
        
        https.get("https://getcomposer.org/composer.phar", (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(() => {
                    console.log("composer.phar descargado correctamente.");
                    resolve();
                });
            });
        }).on('error', (err) => {
            fs.unlink(composerPath, () => {}); // Borrar archivo incompleto
            reject(err);
        });
    });
}

async function runComposer() {
    if (!fs.existsSync(composerPath)) {
        try {
            await downloadComposer();
        } catch (err) {
            console.error("Error al descargar composer.phar:", err);
            process.exit(1);
        }
    }

    console.log(`Ejecutando: php composer.phar ${args.join(" ")}`);
    
    const composer = spawn(phpPath, [composerPath, ...args], {
        stdio: "inherit",
        shell: false,
        cwd: projectRoot
    });

    composer.on("error", (err) => {
        console.error("Error al ejecutar Composer:", err);
    });
    
    composer.on("close", (code) => {
        if (code !== 0) {
            console.log(`Composer finalizó con código ${code}`);
        }
    });
}

runComposer();
