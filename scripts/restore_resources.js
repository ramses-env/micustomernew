import fs from 'fs';
import path from 'path';

const PROJECT_ROOT = process.cwd();
const BUILD_DIR = path.join(PROJECT_ROOT, 'public/build');
const MANIFEST_PATH = path.join(BUILD_DIR, 'manifest.json');
const RESOURCES_DIR = path.join(PROJECT_ROOT, 'resources');
const CHUNKS_DIR = path.join(RESOURCES_DIR, 'js/chunks');

// Ensure manifest exists
if (!fs.existsSync(MANIFEST_PATH)) {
    console.error('Manifest not found:', MANIFEST_PATH);
    process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

// 1. Prepare Maps
// builtFilename (basename) -> targetAbsolutePath
const fileMap = {};

// Prepare directories
if (!fs.existsSync(CHUNKS_DIR)) {
    console.log(`Creating chunks directory: ${CHUNKS_DIR}`);
    fs.mkdirSync(CHUNKS_DIR, { recursive: true });
}

// 2. First Pass: Determine targets for all files in manifest
Object.values(manifest).forEach(entry => {
    // entry.file is relative to public/build, e.g. "assets/foo.js"
    const builtBasename = path.basename(entry.file);

    if (entry.src) {
        // Source Entry
        const targetPath = path.join(PROJECT_ROOT, entry.src);
        fileMap[builtBasename] = targetPath;

        const targetDir = path.dirname(targetPath);
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }
    } else {
        // Chunk or Asset
        if (builtBasename.endsWith('.css')) {
            const targetPath = path.join(RESOURCES_DIR, 'css/chunks', builtBasename);
            if (!fs.existsSync(path.dirname(targetPath))) {
                fs.mkdirSync(path.dirname(targetPath), { recursive: true });
            }
            fileMap[builtBasename] = targetPath;
        } else if (builtBasename.endsWith('.js')) {
            const targetPath = path.join(CHUNKS_DIR, builtBasename);
            fileMap[builtBasename] = targetPath;
        } else {
            // Images etc? mapped to assets dir in resources?
            // For now, map to resources/assets/ if needed, or skip.
            // Manifest usually contains mostly JS/CSS/Fonts/Images referenced in code.
            const targetPath = path.join(RESOURCES_DIR, 'assets_restored', builtBasename);
            if (!fs.existsSync(path.dirname(targetPath))) {
                fs.mkdirSync(path.dirname(targetPath), { recursive: true });
            }
            fileMap[builtBasename] = targetPath;
        }
    }
});

console.log(`Mapped ${Object.keys(fileMap).length} files.`);

// 3. Second Pass: Copy and Rewrite
Object.entries(fileMap).forEach(([builtBasename, targetPath]) => {
    const entry = Object.values(manifest).find(e => path.basename(e.file) === builtBasename);
    if (!entry) return;

    const sourcePath = path.join(BUILD_DIR, entry.file);

    if (!fs.existsSync(sourcePath)) {
        console.warn(`Source built file missing: ${sourcePath}`);
        return;
    }

    let content = fs.readFileSync(sourcePath, 'utf8');

    // Rewrite Imports (only for JS/CSS files)
    if (builtBasename.endsWith('.js') || builtBasename.endsWith('.css')) {
        // Relaxed regex to capture common quote styles and paths
        // Matches: quote, any path chars ending in mapped filename, quote
        // We iterate specifically on our mapped keys to be safer? 
        // No, verifying every string is too slow/complex. Regex replacement is standard.
        // We look for ./ or ../ followed by a filename we know is in our map.

        content = content.replace(/(["'])(\.?\.?\/[^"']+\.\w+)\1/g, (match, quote, importPath) => {
            const importBasename = path.basename(importPath);
            if (fileMap[importBasename]) {
                const absoluteTargetOfImport = fileMap[importBasename];
                const currentDir = path.dirname(targetPath);
                let newRelativePath = path.relative(currentDir, absoluteTargetOfImport);

                if (!newRelativePath.startsWith('.')) {
                    newRelativePath = './' + newRelativePath;
                }
                newRelativePath = newRelativePath.replace(/\\/g, '/');
                return `${quote}${newRelativePath}${quote}`;
            }
            return match;
        });
    }

    fs.writeFileSync(targetPath, content);
});

console.log('Restoration completed successfully.');
