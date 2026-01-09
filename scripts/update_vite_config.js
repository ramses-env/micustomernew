import fs from 'fs';
import path from 'path';

const manifestPath = path.join(process.cwd(), 'temp_manifest.json');
const viteConfigPath = path.join(process.cwd(), 'vite.config.js');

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
const formattedSources = sortedSources.map(s => `                '${s}',`).join('\n');

let viteConfig = fs.readFileSync(viteConfigPath, 'utf8');

// Regex to replace input array content. 
// We look for "input: [" and the matching ending bracket "]"
// This simple regex assumes the input array is properly formatted and doesn't contain hidden brackets in comments.
const regex = /(input\s*:\s*\[)([\s\S]*?)(\])/;

if (regex.test(viteConfig)) {
    viteConfig = viteConfig.replace(regex, `$1\n${formattedSources}\n            $3`);
    fs.writeFileSync(viteConfigPath, viteConfig);
    console.log(`Updated vite.config.js with ${sortedSources.length} entries.`);
} else {
    console.error("Could not find 'input: [...]' in vite.config.js");
    process.exit(1);
}
