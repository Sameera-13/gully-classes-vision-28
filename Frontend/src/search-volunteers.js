const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const ignore = ['node_modules', '.git', 'dist'];

walkDir('c:/Users/Singh/gully-classes-vision-28/Frontend/src', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.js')) {
    const content = fs.readFileSync(filePath, 'utf8');
    if (content.toUpperCase().includes('VOLUNTEERS')) {
      const lines = content.split('\n');
      lines.forEach((line, i) => {
        if (line.toUpperCase().includes('VOLUNTEERS')) {
          console.log(`${filePath}:${i + 1}: ${line.trim()}`);
        }
      });
    }
  }
});
