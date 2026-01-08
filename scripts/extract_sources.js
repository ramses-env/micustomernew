import fs from 'fs';
import path from 'path';

const manifestPath = path.join(process.cwd(), 'temp_manifest.json');
if (!fs.existsSync(manifestPath)) {
    console.error("Manifest not found at " + manifestPath);
    process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const sources = new Set();

Object.values(manifest).forEach(entry => {
    if (entry.src) {
        sources.add(entry.src);
    }
});

const sortedSources = Array.from(sources).sort();
console.log(JSON.stringify(sortedSources, null, 4));
