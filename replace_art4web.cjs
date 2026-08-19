const fs = require('fs');
const path = require('path');

function replaceText(content) {
    let newContent = content;
    newContent = newContent.replace(/Website by/g, 'Website designed by');
    newContent = newContent.replace(/Art4web/g, 'prashant');
    newContent = newContent.replace(/https:\/\/www\.art4web\.co\//g, '#');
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

console.log('Finished Art4web -> prashant replacement.');
