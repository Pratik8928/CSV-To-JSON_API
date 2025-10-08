🧩 Overview

This Node.js application reads a CSV file, converts it into JSON objects (manually, without using external CSV parsing libraries), uploads the converted data into a PostgreSQL database, and prints the age distribution of all users to the console.

⚙️ Features

✅ Converts CSV to JSON (supports nested keys like address.line1)
✅ Uploads parsed data to PostgreSQL
✅ Stores structured JSON in address and additional_info JSONB columns
✅ Calculates and prints age-group distribution report
✅ Environment-configurable CSV path and database credentials
✅ Uses only core Node.js modules and standard libraries (no csv-to-json NPM packages)

🛠️ Tech Stack

Node.js (v18+)
Express.js
PostgreSQL
dotenv for environment variables

📂 Project Structure
csv-json-api/
├── index.js              # Main Express API
├── db.js                 # PostgreSQL connection
├── utils/
│   └── csvParser.js      # Custom CSV-to-JSON parser
├── csv/
│   └── users.csv         # Input CSV file
├── .env                  # Environment variables (local only)
├── .gitignore
└── README.md
