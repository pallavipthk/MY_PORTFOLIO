const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'Portfolio.jsx');
const content = fs.readFileSync(filePath, 'utf8');

console.log("File length:", content.length);
console.log("Starts with:", content.substring(0, 150));
console.log("Ends with:", content.substring(content.length - 150));
