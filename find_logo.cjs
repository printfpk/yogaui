const fs = require('fs');
const path = './extracted_body.html';
const content = fs.readFileSync(path, 'utf8');

const matches = content.match(/<a[^>]*href="index\.html"[^>]*>.*?<\/a>/gi);
if (matches) {
  matches.forEach((match, i) => {
    if (match.includes('svg')) {
       console.log(`Match ${i}:`, match.substring(0, 150) + '...');
    }
  });
} else {
  console.log('No matches');
}
