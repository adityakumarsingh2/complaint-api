Complaint / Issue Tracker API
📌 Problem Statement

This project is a backend REST API built using Node.js and Express.js to manage complaints or issues.
The goal is to understand Express routing, middleware, and clean backend architecture.

⚠️ No database is used — all data is stored in memory using JavaScript arrays.

🎯 Objectives

* Learn REST API design with Express.js
* Understand separation of concerns (routes, controllers, middleware)
* Practice middleware execution order
* Work with in-memory data storage

🚫 Mandatory Rules Followed

* No database
* In-memory arrays only
* Uses express.Router()
* No business logic in routes
* Logic handled in controllers
* Uses ES Modules (import/export)
* Follows the given folder structure

📁 Project Folder Structure
complaint-api/
├── server.js
├── app.js
├── routes/
│   └── complaint.routes.js
├── controllers/
│   └── complaint.controller.js
├── middleware/
│   ├── logger.middleware.js
│   └── auth.middleware.js
└── package.json

🧱 Complaint Object Structure
{
  "id": 1,
  "title": "Internet not working",
  "description": "WiFi is down since morning",
  "status": "open"
}


id → Unique number
title → Complaint title
description → Complaint details
status → open or resolved

🌐 API Endpoints

GET /complaints → Fetch all complaints (Public)
POST /complaints → Create a complaint (Public)
PUT /complaints/:id/resolve → Resolve complaint (Protected)
DELETE /complaints/:id → Delete complaint (Protected)

🛡️ Middleware Used

Logger Middleware (App-Level)
Logs HTTP method and URL for every request

Auth Middleware (Router-Level)
Logs Auth checked and protects resolve and delete routes

🔄 Middleware Execution Order

* Logger Middleware
* Auth Middleware (protected routes only)
* Controller Logic

▶️ How to Run the Server
npm install
npm start

Output:
Server running on port 3000

🧪 Testing

Browser → GET requests
Postman → POST, PUT, DELETE requests

📌 Conclusion

This project demonstrates a clean and modular Express.js backend architecture using routes,
controllers, and middleware, without any database, focused on learning backend fundamentals.
