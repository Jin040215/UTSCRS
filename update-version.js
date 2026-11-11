const fs = require('fs');
const path = require('path');

const versionPath = path.join(__dirname, 'public', 'version.json');
const versionData = { version: Date.now().toString() };

if (!fs.existsSync(path.join(__dirname, 'public'))) {
  fs.mkdirSync(path.join(__dirname, 'public'));
}

fs.writeFileSync(versionPath, JSON.stringify(versionData));
console.log(`Updated version.json to ${versionData.version}`);
