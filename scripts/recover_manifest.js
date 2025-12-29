
const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, '../public/build/manifest.json');

try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    console.log('Manifest Mappings:');
    for (const [key, value] of Object.entries(manifest)) {
        if (key.startsWith('resources/') && value.file) {
            console.log(`${key} -> ${value.file}`);
        }
    }
} catch (e) {
    console.error('Error reading manifest:', e.message);
}
