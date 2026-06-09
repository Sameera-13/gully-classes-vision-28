import fs from 'fs';
import path from 'path';

const srcDir = 'c:/Users/Singh/gully-classes-vision-28/Frontend/src';

const replacements = {
  'about-team.jpg': 'core-team-new.jpg',
  'gallery-1.jpg': 'gallery-group.jpg',
  'gallery-3.jpg': 'children-group-joy.jpg',
  'gallery-4.jpg': 'classroom-teaching.jpg',
  'gallery-5.jpg': 'education-class.jpg',
  'gallery-6.jpg': 'education-group.jpg',
  'gallery-children.png': 'children-group-joy.jpg',
  'women-empowerment.png': 'women-empowerment-new.jpg',
  'community-program.jpg': 'community-development-new.jpg'
};

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    
    for (const [missing, replacement] of Object.entries(replacements)) {
      const regex = new RegExp(`@/assets/${missing.replace('.', '\\.')}`, 'g');
      content = content.replace(regex, `@/assets/${replacement}`);
    }
    
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${filePath}`);
    }
  }
});
