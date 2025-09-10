# Sports Equipment Inventory Management System

## Overview
This project is a simple Sports Equipment Inventory Management System built using HTML, CSS, and JavaScript for the frontend, and Node.js with Express.js for the backend. It allows an admin user to manage sports equipment records through a web interface.

## Features
- Admin Login
- Add new equipment
- Update existing equipment
- Delete equipment
- View list of all equipment

## File Structure
```
sports-equipment-inventory
├── server.js          # Entry point for the Express server
├── data.json          # JSON file to store equipment records
├── public
│   ├── index.html     # HTML structure for login and equipment management
│   ├── style.css      # Simple styling for the application
│   └── script.js      # Frontend logic for user interactions
└── README.md          # Documentation for the project
```

## Setup Instructions
1. Clone the repository or download the project files.
2. Navigate to the project directory.
3. Install the required dependencies by running:
   ```
   npm install express
   ```
4. Start the server by running:
   ```
   node server.js
   ```
5. Open your web browser and go to `http://localhost:3000` to access the application.

## Usage
- Use the credentials:
  - Username: `admin`
  - Password: `admin123`
- After logging in, you can manage the sports equipment by adding, updating, deleting, and viewing the list of equipment.

## Notes
- The data is stored in `data.json`, which is used for CRUD operations.
- This project is intended for educational purposes and is kept simple for easy understanding and local execution.