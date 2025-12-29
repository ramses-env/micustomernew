
const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname, '..');
const manifestPath = path.join(projectRoot, 'public/build/manifest.json');
const buildDir = path.join(projectRoot, 'public/build');

if (!fs.existsSync(manifestPath)) {
    console.error('Manifest file not found at:', manifestPath);
    process.exit(1);
}

try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    console.log('Starting resource restoration with dependencies...');

    let restoredCount = 0;
    let errorCount = 0;

    // Helper to get manifest entry by key
    // The keys in imports list seem to match keys in manifest (e.g. "_modal-BhT3xIlM.js")
    const getManifestEntry = (key) => manifest[key];

    // Helper to copy file
    const copyFile = (sourceRelativePath, targetDir) => {
        const sourceFile = path.join(buildDir, sourceRelativePath);
        const fileName = path.basename(sourceRelativePath);
        const targetFile = path.join(targetDir, fileName);

        if (fs.existsSync(sourceFile)) {
             if (!fs.existsSync(targetDir)) {
                fs.mkdirSync(targetDir, { recursive: true });
            }
            if (!fs.existsSync(targetFile)) { // Avoid overwriting/re-copying
                 fs.copyFileSync(sourceFile, targetFile);
                 console.log(`  -> Dep: ${fileName}`);
            }
            return true;
        } else {
            console.error(`  Failed to find dependency source: ${sourceFile}`);
            return false;
        }
    };

    // Recursive function to restore dependencies
    const restoreDependencies = (entryUserKey, targetDir, visited = new Set()) => {
        const entry = getManifestEntry(entryUserKey);
        if (!entry || !entry.imports) return;

        for (const importKey of entry.imports) {
            if (visited.has(importKey)) continue;
            visited.add(importKey);

            const importEntry = getManifestEntry(importKey);
            if (importEntry && importEntry.file) {
                // Copy this dependency to the targetDir
                copyFile(importEntry.file, targetDir);
                
                // Recurse
                restoreDependencies(importKey, targetDir, visited);
            }
        }
    };

    for (const [key, value] of Object.entries(manifest)) {
        if (key.startsWith('resources/')) {
            const originalSourcePath = key;
            const compiledAssetPath = value.file;

            if (!compiledAssetPath) continue;

            const sourceFile = path.join(buildDir, compiledAssetPath);
            const targetFile = path.join(projectRoot, originalSourcePath);
            const targetDir = path.dirname(targetFile);

            if (fs.existsSync(sourceFile)) {
                if (!fs.existsSync(targetDir)) {
                    fs.mkdirSync(targetDir, { recursive: true });
                }

                // Copy main file
                fs.copyFileSync(sourceFile, targetFile);
                console.log(`Restored: ${originalSourcePath}`);
                restoredCount++;

                // Restore dependencies into the SAME directory
                // assuming imports are relative like "./chunk.js"
                restoreDependencies(key, targetDir);
                
            } else {
                console.error(`Failed to restore ${originalSourcePath}: Source asset not found`);
                errorCount++;
            }
        }
    }

    console.log(`\nRestoration complete.`);
    console.log(`Files restored (main): ${restoredCount}`);
    console.log(`Errors: ${errorCount}`);

} catch (e) {
    console.error('Error during restoration:', e);
}
