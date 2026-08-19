const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '../www.zuffa.studio/index.html'), 'utf-8');

// Extract styles
const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/g;
let styles = '';
let match;
while ((match = styleRegex.exec(html)) !== null) {
  styles += match[1] + '\n\n';
}

fs.writeFileSync(path.join(__dirname, 'src/index.css'), styles);

// Extract body (specifically the #main element if it exists)
const bodyRegex = /<body[^>]*>([\s\S]*?)<\/body>/;
const bodyMatch = bodyRegex.exec(html);

if (bodyMatch) {
  fs.writeFileSync(path.join(__dirname, 'extracted_body.html'), bodyMatch[1]);
} else {
  console.log("No body found");
}

console.log("Extraction complete.");
