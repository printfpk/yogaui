const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'framer-scripts-v2');
const files = fs.readdirSync(dir);

let replacements = {
  "Skúsenosti s našimi tvárovými terapiami": "Experiences with our face therapies",
  "Spojte sa": "Connect",
  "s nami": "with us"
};

for (const f of files) {
  const filepath = path.join(dir, f);
  let content = fs.readFileSync(filepath, 'utf-8');
  let changed = false;

  for (const [sk, en] of Object.entries(replacements)) {
    // Replace exact text
    if (content.includes(sk)) {
      content = content.replace(new RegExp(sk, 'g'), en);
      changed = true;
    }
    // Replace uppercase text
    if (content.includes(sk.toUpperCase())) {
      content = content.replace(new RegExp(sk.toUpperCase(), 'g'), en.toUpperCase());
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(filepath, content);
    console.log(`Updated ${f}`);
  }
}
console.log("Done");
