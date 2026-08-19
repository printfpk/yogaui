const fs = require('fs');
const path = require('path');

const rootDir = 'c:\\Users\\prash\\New folder\\zuffa.studio';
const reactAppDir = path.join(rootDir, 'react-app');
const publicDir = path.join(reactAppDir, 'public');

// 1. Copy folders to public
const items = fs.readdirSync(rootDir);
const ignore = ['react-app', 'hts-cache', 'hts-log.txt'];

function copyRecursiveSync(src, dest) {
  var exists = fs.existsSync(src);
  var stats = exists && fs.statSync(src);
  var isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest);
    fs.readdirSync(src).forEach(function(childItemName) {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

items.forEach(item => {
  if (!ignore.includes(item)) {
    const srcPath = path.join(rootDir, item);
    const destPath = path.join(publicDir, item);
    console.log(`Copying ${item} to public...`);
    copyRecursiveSync(srcPath, destPath);
  }
});

// 2. Replace references
const replaceText = (content) => {
  // We explicitly replace dependencies we moved:
  let newContent = content;
  const deps = ['framerusercontent.com', 'cdn.framerauth.com', 'www.zlatafirma.eu', 'www.googletagmanager.com', 'www.zuffa.studio'];
  deps.forEach(dep => {
      // Replace ../<dep> with /<dep>
      const regex = new RegExp(`\\.\\.\\/${dep.replace(/\./g, '\\.')}`, 'g');
      newContent = newContent.replace(regex, `/${dep}`);
  });
  return newContent;
};

const processFile = (filePath) => {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    let newContent = replaceText(content);
    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Updated paths in ${filePath}`);
    }
  }
}

processFile(path.join(reactAppDir, 'extracted_body.html'));
processFile(path.join(reactAppDir, 'index.html'));

const scriptsDir = path.join(publicDir, 'framer-scripts-v2');
if (fs.existsSync(scriptsDir)) {
  fs.readdirSync(scriptsDir).forEach(file => {
    if (file.endsWith('.mjs') || file.endsWith('.js')) {
      processFile(path.join(scriptsDir, file));
    }
  });
}

console.log('Done migrating dependencies!');
