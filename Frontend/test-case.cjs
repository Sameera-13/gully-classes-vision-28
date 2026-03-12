const fs = require('fs');
const path = require('path');
const srcDir = path.resolve('./src');

let errors = 0;
function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.resolve(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.ts') || file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(srcDir);
files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const regex = /from\s+['\"]([^'\"]+)['\"]/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        let importPath = match[1];
        if (importPath.startsWith('.')) {
            let dirname = path.dirname(file);
            let targetDir = path.resolve(dirname, importPath);
            try {
                let p = require.resolve(targetDir, { paths: [dirname] });
                // Get absolute directory of the resolved path
                let dirOfP = path.dirname(p);
                let baseOfP = path.basename(p);
                let actualFiles = fs.readdirSync(dirOfP);
                if (!actualFiles.includes(baseOfP)) {
                    console.log('CASE SENSITIVITY ERROR:');
                    console.log('  File: ' + file);
                    console.log('  Import: ' + importPath);
                    console.log('  Resolved to: ' + p);
                    errors++;
                }
            } catch(e) { }
        }
    }
});
if (errors === 0) console.log('No local path case issues found.');
