const fs = require('fs');
const path = require('path');

const dir = './public/framer-scripts-v2';
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (file.endsWith('.mjs') || file.endsWith('.js')) {
        const filePath = path.join(dir, file);
        let content = fs.readFileSync(filePath, 'utf8');

        // Replace variations of Zuffa
        content = content.replace(/ŽUFFA/g, 'YOGA');
        content = content.replace(/ZUFFA/g, 'YOGA');
        content = content.replace(/Žuffa/g, 'Yoga');
        content = content.replace(/Zuffa/g, 'Yoga');
        content = content.replace(/žuffa/g, 'yoga');
        content = content.replace(/zuffa/g, 'yoga');

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Replaced in ${file}`);
    }
});

console.log('Done replacing in JS bundles.');
