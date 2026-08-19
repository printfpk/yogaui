const fs = require('fs');
const path = require('path');

function replaceText(content) {
    let newContent = content;
    // Base names
    newContent = newContent.replace(/ŽUFFA/g, 'YOGA');
    newContent = newContent.replace(/ZUFFA/g, 'YOGA');
    newContent = newContent.replace(/Žuffa/g, 'Yoga');
    newContent = newContent.replace(/Zuffa/g, 'Yoga');
    newContent = newContent.replace(/žuffa/g, 'yoga');
    newContent = newContent.replace(/zuffa/g, 'yoga');
    
    // Feminine names (Žuffová)
    newContent = newContent.replace(/ŽUFFOVÁ/g, 'YOGA');
    newContent = newContent.replace(/ZUFFOVA/g, 'YOGA');
    newContent = newContent.replace(/Žuffová/g, 'Yoga');
    newContent = newContent.replace(/Zuffová/g, 'Yoga');
    newContent = newContent.replace(/Zuffova/g, 'Yoga');
    newContent = newContent.replace(/žuffová/g, 'yoga');
    newContent = newContent.replace(/zuffová/g, 'yoga');
    newContent = newContent.replace(/zuffova/g, 'yoga');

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

console.log('Finished deep replacement.');
