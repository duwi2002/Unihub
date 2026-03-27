const fs = require('fs');
const path = require('path');

function walkSync(dir, filelist = []) {
  if (!fs.existsSync(dir)) return filelist;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filepath = path.join(dir, file);
    if (fs.statSync(filepath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist' && file !== 'build') {
        filelist = walkSync(filepath, filelist);
      }
    } else {
      filelist.push(filepath);
    }
  }
  return filelist;
}

const frontendSrcPath = path.resolve(process.cwd(), 'frontend/src');
const backendPath = path.resolve(process.cwd(), 'backend');

const ignoreFiles = ['package.json', 'package-lock.json', '.env', '.gitignore'];

let allFiles = [];
if (fs.existsSync(frontendSrcPath)) {
  allFiles = allFiles.concat(walkSync(frontendSrcPath));
}
if (fs.existsSync(backendPath)) {
  allFiles = allFiles.concat(walkSync(backendPath));
}

const fileMapping = new Map(); // oldPath -> newPath

for (const filepath of allFiles) {
  const parsed = path.parse(filepath);
  if (ignoreFiles.includes(parsed.base)) continue;
  
  if (!parsed.base.startsWith('eventmanagement_')) {
    const newBase = 'eventmanagement_' + parsed.base;
    const newPath = path.join(parsed.dir, newBase);
    fileMapping.set(filepath, newPath);
  }
}

for (const [oldPath, newPath] of fileMapping) {
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
  }
}

let allFilesPostRename = [];
if (fs.existsSync(path.resolve(process.cwd(), 'frontend'))) {
  allFilesPostRename = allFilesPostRename.concat(walkSync(path.resolve(process.cwd(), 'frontend')));
}
if (fs.existsSync(backendPath)) {
  allFilesPostRename = allFilesPostRename.concat(walkSync(backendPath));
}
allFilesPostRename = allFilesPostRename.filter(f => !f.includes('node_modules') && !f.includes('.git'));

for (const filepath of allFilesPostRename) {
  let content = fs.readFileSync(filepath, 'utf8');
  let originalContent = content;

  for (const [oldPath, newPath] of fileMapping) {
    const oldParsed = path.parse(oldPath);
    const newParsed = path.parse(newPath);

    // Escape regex characters in filename just in case, though usually alphanumeric
    const safeOldName = oldParsed.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // This regex looks for: quote, dot, any non-quote pointing to directory separator, the old name, then quote or dot
    const regex2 = new RegExp(`(['"]\\.[^'"]*?\\/)${safeOldName}(['"\\.])`, 'g');
    content = content.replace(regex2, `$1${newParsed.name}$2`);
    
    const regex3 = new RegExp(`(['"]\\.\\/)${safeOldName}(['"\\.])`, 'g');
    content = content.replace(regex3, `$1${newParsed.name}$2`);
  }

  if (filepath.endsWith('package.json')) {
     content = content.replace(/node (\w+\.js)/g, (match, p1) => {
        if (!p1.startsWith('eventmanagement_')) {
            return `node eventmanagement_${p1}`;
        }
        return match;
     });
     content = content.replace(/nodemon (\w+\.js)/g, (match, p1) => {
        if (!p1.startsWith('eventmanagement_')) {
            return `nodemon eventmanagement_${p1}`;
        }
        return match;
     });
  }

  if (filepath.endsWith('index.html')) {
     content = content.replace(/\/src\/(.*?\.jsx?)/g, (match, p1) => {
        if (!p1.startsWith('eventmanagement_')) {
            return `/src/eventmanagement_${p1}`;
        }
        return match;
     });
  }

  if (content !== originalContent) {
    fs.writeFileSync(filepath, content, 'utf8');
  }
}

console.log('Renaming and import update completed.');
