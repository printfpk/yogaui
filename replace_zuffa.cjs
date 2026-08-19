const fs = require('fs');
const path = './extracted_body.html';
let content = fs.readFileSync(path, 'utf8');

// Replace variations of Zuffa
content = content.replace(/ŽUFFA/g, 'YOGA');
content = content.replace(/ZUFFA/g, 'YOGA');
content = content.replace(/Žuffa/g, 'Yoga');
content = content.replace(/Zuffa/g, 'Yoga');
content = content.replace(/žuffa/g, 'yoga');
content = content.replace(/zuffa/g, 'yoga');

fs.writeFileSync(path, content, 'utf8');
console.log('Replaced all occurrences of Zuffa with Yoga.');
