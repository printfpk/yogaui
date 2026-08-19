const fs = require('fs');

const path = './extracted_body.html';
let content = fs.readFileSync(path, 'utf8');

const logoRegex = /<a[^>]*data-framer-name="Logo"[^>]*>[\s\S]*?<\/a>/g;

const newLogo = `<a href="index.html" style="display: flex; align-items: center; justify-content: center;"><img src="yogacure_logo.jpg" alt="YogaCure" style="height: 36px; border-radius: 4px;" /></a>`;

content = content.replace(logoRegex, newLogo);

fs.writeFileSync(path, content, 'utf8');
console.log('Replaced logo successfully.');
