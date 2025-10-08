
const fs = require('fs');

function parseCSV(filePath) {
  const data = fs.readFileSync(filePath, 'utf8');
  const [headerLine, ...rows] = data.trim().split('\n');

  const headers = headerLine.split(',').map(h => h.trim());
  const result = [];

  for (const row of rows) {
    const values = row.split(',').map(v => v.trim());
    const obj = {};

    headers.forEach((header, i) => {
      setNestedProperty(obj, header, values[i]);
    });

    result.push(obj);
  }

  return result;
}

function setNestedProperty(obj, keyPath, value) {
  const keys = keyPath.split('.');
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) current[keys[i]] = {};
    current = current[keys[i]];
  }

  current[keys[keys.length - 1]] = value;
}

module.exports = parseCSV;
