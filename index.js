console.log("Starting server...");
require('dotenv').config(); 

const express = require('express');
const dotenv = require('dotenv');
const parseCSV = require('./utils/csvParser');


const pool = require('./db');

dotenv.config();

const app = express();

app.get('/upload', async (req, res) => {
  try {
    const records = parseCSV(process.env.CSV_PATH);

    for (const record of records) {
      const { name, age, ...rest } = record;
      const fullName = `${name.firstName} ${name.lastName}`;
      const { address, ...additionalInfo } = rest;

      await pool.query(
        `INSERT INTO users (name, age, address, additional_info)
         VALUES ($1, $2, $3, $4)`,
        [fullName, parseInt(age), address || {}, additionalInfo || {}]
      );
    }

    console.log(await getAgeDistribution());
    res.send('Data uploaded successfully!');
  } catch (err) {
  console.error("Detailed error:", err);
  res.status(500).send(`Error processing file: ${err.message}`);
}

});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);

async function getAgeDistribution() {
  const { rows } = await pool.query('SELECT age FROM users');
  const total = rows.length;
  const groups = { '<20': 0, '20-40': 0, '40-60': 0, '>60': 0 };

  for (const { age } of rows) {
    if (age < 20) groups['<20']++;
    else if (age <= 40) groups['20-40']++;
    else if (age <= 60) groups['40-60']++;
    else groups['>60']++;
  }

  const report = {};
  for (const key in groups) {
    report[key] = ((groups[key] / total) * 100).toFixed(2);
  }

  console.log('Age Group % Distribution');
  console.log(report);
  return report;
}
app.listen(process.env.PORT, () =>
  console.log(`✅ Server running on port ${process.env.PORT}`)
);
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
});
