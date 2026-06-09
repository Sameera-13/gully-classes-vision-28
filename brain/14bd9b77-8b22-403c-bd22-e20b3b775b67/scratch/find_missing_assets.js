import fs from 'fs';
import path from 'path';

const assetsDir = 'c:/Users/Singh/gully-classes-vision-28/Frontend/src/assets';
const srcDir = 'c:/Users/Singh/gully-classes-vision-28/Frontend/src';

const existingAssets = new Set(fs.readdirSync(assetsDir).map(f => f.toLowerCase()));

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const missing = new Set();
const assetRegex = /@\/assets\/([^'"]+)/g;

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.js')) {
    const content = fs.readFileSync(filePath, 'utf8');
    let match;
    while ((match = assetRegex.exec(content)) !== null) {
      const assetName = match[1];
      if (!existingAssets.has(assetName.toLowerCase())) {
        missing.add(assetName);
      }
    }
  }
});

console.log('Missing assets:', Array.from(missing));
