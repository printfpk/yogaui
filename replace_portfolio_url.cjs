const fs = require('fs');
const path = require('path');

function replaceText(content) {
    let newContent = content;
    newContent = newContent.replace(/href="#"( target="_blank" rel)>prashant<\/a>/g, 'href="https://prashant-tau.vercel.app/"$1>prashant</a>');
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

console.log('Finished portfolio URL replacement.');
