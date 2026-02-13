const fs = require('fs');
const path = require('path');

const assetsDir = path.join('Frontend', 'src', 'assets');
const outputFile = 'assets_list.txt';

try {
    const files = fs.readdirSync(assetsDir);
    const content = files.join('\n');
    fs.writeFileSync(outputFile, content);
    console.log('List written to ' + outputFile);
} catch (err) {
    console.error('Error listing files:', err);
}
