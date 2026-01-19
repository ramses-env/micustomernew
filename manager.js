import inquirer from 'inquirer';
import chalk from 'chalk';
import { spawn } from 'child_process';
import { existsSync, readFileSync, writeFileSync, rmSync } from 'fs';
import { join } from 'path';

// Configuration for Paths (Hardcoded based on system discovery)
const PHP_PATH = join(process.cwd(), 'php_8.4', 'php.exe');
const COMPOSER_PATH = join(process.cwd(), 'composer.phar');

// Verify paths exist
if (!existsSync(PHP_PATH)) {
    console.log(chalk.red.bold(`\n❌ Error: PHP 8.4 not found at: ${PHP_PATH}`));
    console.log(chalk.yellow("Please ensure the 'php8.4' folder is in the project root.\n"));
    process.exit(1);
}

// Helper to run commands
const runCommand = (command, args, cwd = process.cwd(), prefix = '') => {
    return new Promise((resolve, reject) => {
        const cmdString = `${command} ${args.join(' ')}`;
        console.log(chalk.gray(`\n> Executing: ${cmdString}`));

        const child = spawn(`"${command}"`, args, {
            stdio: 'inherit',
            cwd,
            shell: true
        });

        child.on('close', (code) => {
            if (code === 0) {
                resolve();
            } else {
                reject(new Error(`Command failed with code ${code}`));
            }
        });
    });
};

const mainMenu = async () => {
    console.clear();
    console.log(chalk.cyan.bold('╔════════════════════════════════════════════════╗'));
    console.log(chalk.cyan.bold('║   🚀 DEVELOPMENT MANAGER - PHP 8.4 (PORTABLE)   ║'));
    console.log(chalk.cyan.bold('╚════════════════════════════════════════════════╝'));
    console.log('');

    const choices = [
        new inquirer.Separator('--- 🚀 INICIAR ---'),
        { name: 'Iniciar Todo (PHP + Vite)', value: 'dev' },
        { name: 'Iniciar Solo Servidor PHP', value: 'dev-php' },
        { name: 'Iniciar Solo Servidor Vite', value: 'dev-node' },

        new inquirer.Separator('--- 📦 INSTALAR ---'),
        { name: 'Instalar Todas las Dependencias', value: 'install' },
        { name: 'Instalar Dependencias PHP (Composer)', value: 'install-php' },
        { name: 'Instalar Dependencias Node (NPM)', value: 'install-node' },
        { name: 'Actualizar Versión de PHP del Proyecto', value: 'update-php' },

        new inquirer.Separator('--- 🛠 HERRAMIENTAS ---'),
        { name: 'Ejecutar Comando Artisan', value: 'artisan' },
        { name: 'Limpiar Caché de Laravel', value: 'cache' },
        { name: 'Verificar Versiones del Sistema', value: 'check' },
        { name: 'Salir', value: 'exit' }
    ];

    try {
        const answer = await inquirer.prompt([
            {
                type: 'rawlist',
                name: 'action',
                message: 'Seleccione una acción:',
                choices,
                pageSize: 15
            }
        ]);

        const action = answer.action;
        console.log("Debug: Selected action:", action);

        switch (action) {
            case 'dev':
                await startDevServer();
                break;
            case 'dev-php':
                await startPhpServerOnly();
                break;
            case 'dev-node':
                await startNodeServerOnly();
                break;
            case 'install':
                await installDependencies();
                break;
            case 'install-php':
                await installPhpDependencies();
                break;
            case 'install-node':
                await installNodeDependencies();
                break;
            case 'update-php':
                await updatePhpVersion();
                break;
            case 'artisan':
                await runArtisan();
                break;
            case 'cache':
                await clearCache();
                break;
            case 'check':
                await checkVersions();
                break;
            case 'exit':
                console.log(chalk.green('¡Hasta luego! 👋'));
                process.exit(0);
        }
    } catch (error) {
        console.error(chalk.red('\n❌ An error occurred:'), error);
        console.log('\nPress any key to return to menu...');
        process.stdin.setRawMode(true);
        process.stdin.resume();
        process.stdin.once('data', () => {
            process.stdin.setRawMode(false);
            mainMenu();
        });
    }
};

const askForPort = async () => {
    const { port } = await inquirer.prompt([
        {
            type: 'input',
            name: 'port',
            message: 'Puerto para PHP (presiona Enter para 8000):',
            default: '8000',
            validate: (input) => {
                const port = parseInt(input, 10);
                if (isNaN(port) || port < 1 || port > 65535) {
                    return 'Por favor ingresa un número de puerto válido (1-65535)';
                }
                return true;
            }
        }
    ]);
    return port;
};

async function startDevServer() {
    console.clear();
    console.log(chalk.green.bold('Iniciando Entorno de Desarrollo...'));

    const port = await askForPort();

    // PHP Artisan Serve
    const phpArgs = [PHP_PATH, 'artisan', 'serve', `--port=${port}`];

    // NPM Run Dev
    const npmArgs = ['npm', 'run', 'dev'];

    console.log(chalk.magenta(`Servidor corriendo en http://127.0.0.1:${port}`));

    // Using concurrently approach manually
    const p1 = spawn(`"${phpArgs[0]}"`, phpArgs.slice(1), { stdio: 'inherit', shell: true });
    const p2 = spawn(npmArgs[0], npmArgs.slice(1), { stdio: 'inherit', shell: true });

    // Wait forever
    await new Promise(() => { });
}

async function startPhpServerOnly() {
    console.clear();
    console.log(chalk.green.bold('Iniciando Solo Servidor PHP...'));
    const port = await askForPort();
    const phpArgs = [PHP_PATH, 'artisan', 'serve', `--port=${port}`];
    console.log(chalk.magenta(`Servidor corriendo en http://127.0.0.1:${port}`));
    await runCommand(phpArgs[0], phpArgs.slice(1));
    await waitReturn();
}

async function startNodeServerOnly() {
    console.clear();
    console.log(chalk.green.bold('Iniciando Solo Servidor Vite...'));
    await runCommand('npm', ['run', 'dev']);
    await waitReturn();
}

async function installDependencies() {
    await installPhpDependencies();
    await installNodeDependencies();
    console.log(chalk.green.bold('\n✅ ¡Todas las dependencias instaladas con éxito!'));
    await waitReturn();
}

async function installPhpDependencies() {
    console.log(chalk.yellow('\n📦 Instalando Dependencias PHP (vía Composer personalizado)...'));
    await runCommand(PHP_PATH, [COMPOSER_PATH, 'install']);
    await waitReturn();
}

async function installNodeDependencies() {
    console.log(chalk.yellow('\n📦 Instalando Dependencias Node...'));
    await runCommand('npm', ['install']);
    await waitReturn();
}

async function runArtisan() {
    const { command } = await inquirer.prompt([
        {
            type: 'input',
            name: 'command',
            message: 'Introduce el comando artisan (ej., "migrate"):',
        }
    ]);

    await runCommand(PHP_PATH, ['artisan', ...command.split(' ')]);
    await waitReturn();
}

async function clearCache() {
    console.log(chalk.yellow('\n🧹 Limpiando cachés...'));
    await runCommand(PHP_PATH, ['artisan', 'config:clear']);
    await runCommand(PHP_PATH, ['artisan', 'route:clear']);
    await runCommand(PHP_PATH, ['artisan', 'view:clear']);
    console.log(chalk.green.bold('\n✅ ¡Cachés limpiadas!'));
    await waitReturn();
}

async function checkVersions() {
    console.log(chalk.cyan.bold('\n🔍 Verificación de Versión PHP (' + PHP_PATH + '):'));
    await runCommand(PHP_PATH, ['-v']);

    console.log(chalk.cyan.bold('\n🔍 Verificación de Versión Composer:'));
    await runCommand(PHP_PATH, [COMPOSER_PATH, '--version']);

    await waitReturn();
}

async function updatePhpVersion() {
    console.log(chalk.yellow('\n📦 Actualizando versión de PHP en composer.json...'));
    const composerPath = join(process.cwd(), 'composer.json');
    const vendorPath = join(process.cwd(), 'vendor');
    const lockPath = join(process.cwd(), 'composer.lock');

    if (existsSync(composerPath)) {
        // 1. Update composer.json
        const composerJson = JSON.parse(readFileSync(composerPath, 'utf8'));
        composerJson.require.php = '^8.4';
        writeFileSync(composerPath, JSON.stringify(composerJson, null, 4));
        console.log(chalk.green('✅ composer.json actualizado a PHP ^8.4'));

        // 2. Clean install (Delete vendor and lock)
        console.log(chalk.yellow('\n♻️  Limpiando instalación previa (borrando vendor y composer.lock)...'));
        try {
            if (existsSync(vendorPath)) {
                rmSync(vendorPath, { recursive: true, force: true });
                console.log(chalk.gray('   - Carpeta vendor eliminada'));
            }
            if (existsSync(lockPath)) {
                rmSync(lockPath, { force: true });
                console.log(chalk.gray('   - composer.lock eliminado'));
            }
        } catch (e) {
            console.log(chalk.red('❌ Error al eliminar archivos: ' + e.message));
            console.log(chalk.yellow('   Intentando continuar con el update de todas formas...'));
        }

        // 3. Run update
        console.log(chalk.yellow('\n🔄 Ejecutando composer update...'));
        await runCommand(PHP_PATH, [COMPOSER_PATH, 'update']);
        console.log(chalk.green.bold('\n✅ ¡Proyecto actualizado a PHP 8.4 con éxito!'));
    } else {
        console.log(chalk.red('\n❌ No se encontró composer.json'));
    }
    await waitReturn();
}

async function waitReturn() {
    console.log(chalk.gray('\nPresiona Enter para volver al menú...'));
    await inquirer.prompt([{ type: 'input', name: 'enter', message: '' }]);
    mainMenu();
}

// Start
mainMenu();
