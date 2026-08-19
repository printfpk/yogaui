const fs = require('fs');
const path = require('path');

function replaceText(content) {
    let newContent = content;
    // Replace address
    newContent = newContent.replace(/Obchodn[aá]\s*3D,\s*01018\s*[ZŽ]ilina/g, 'India');
    // Also without comma in case it's different in some places
    newContent = newContent.replace(/Obchodn[aá]\s*3D\.?\s*01018\s*[ZŽ]ilina/g, 'India');
    
    // Replace phone number prefix from +421 to +91
    newContent = newContent.replace(/\+421(\s*)905(\s*)275(\s*)049/g, '+91$1905$2275$3049');
    
    return newContent;
}

function processFile(filePath) {
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        let newContent = replaceText(content);
        if (content !== newContent) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Replaced in ${filePath}`);
        }
    }
}

// HTML files
processFile('./extracted_body.html');
processFile('./index.html');

// JS files
const dir = './public/framer-scripts-v2';
if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        if (file.endsWith('.mjs') || file.endsWith('.js')) {
            processFile(path.join(dir, file));
        }
    });
}

console.log('Finished address replacement.');
