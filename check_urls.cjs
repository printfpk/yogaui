const fs = require('fs');
const html = fs.readFileSync('extracted_body.html', 'utf-8');
const matches = html.match(/https:\/\/framerusercontent\.com[^"'\s>]*/g) || [];
console.log([...new Set(matches)].filter(url => !url.includes('.jpg') && !url.includes('.png') && !url.includes('.svg') && !url.includes('.webp')));
