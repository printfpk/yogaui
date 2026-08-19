const fs = require('fs');
const path = './extracted_body.html';
let content = fs.readFileSync(path, 'utf8');

const count = (content.match(/data-framer-name="Logo"/g) || []).length;
console.log('Matches found:', count);

const logoRegex = /<a[^>]*data-framer-name="Logo"[^>]*>[\s\S]*?<\/a>/g;

content = content.replace(logoRegex, (match) => {
    console.log('Replacing match...');
    return `<a href="index.html" style="display: flex; align-items: center; justify-content: center;"><img src="yogacure_logo.jpg" alt="YogaCure" style="height: 36px; border-radius: 4px;" /></a>`;
});

fs.writeFileSync(path, content, 'utf8');
console.log('Done replacing.');
