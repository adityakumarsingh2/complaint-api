<h1>Complaint / Issue Tracker API</h1>

<h2>📌 Problem Statement</h2>
<p>
  This project is a backend REST API built using <strong>Node.js</strong> and
  <strong>Express.js</strong> to manage complaints or issues.
  The goal is to understand Express routing, middleware, and clean backend architecture.
</p>
<p>
  ⚠️ <strong>No database is used</strong> — all data is stored in memory using JavaScript arrays.
</p>

<h2>🎯 Objectives</h2>
<ul>
  <li>Learn REST API design with Express.js</li>
  <li>Understand separation of concerns (routes, controllers, middleware)</li>
  <li>Practice middleware execution order</li>
  <li>Work with in-memory data storage</li>
</ul>

<h2>🚫 Mandatory Rules Followed</h2>
<ul>
  <li>❌ No database</li>
  <li>✅ In-memory arrays only</li>
  <li>✅ Uses <code>express.Router()</code></li>
  <li>❌ No business logic inside routes</li>
  <li>✅ All logic handled inside controllers</li>
  <li>✅ Uses ES Modules (<code>import</code>/<code>export</code>)</li>
  <li>✅ Follows the given folder structure</li>
</ul>

<h2>📁 Project Folder Structure</h2>
<pre><code>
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
  </code></pre>

<h2>🧱 Complaint Object Structure</h2>
<pre><code>
{
  "id": 1,
  "title": "Internet not working",
  "description": "WiFi is down since morning",
  "status": "open"
}
  </code></pre>

<ul>
  <li><strong>id</strong> → Unique number</li>
  <li><strong>title</strong> → Complaint title</li>
  <li><strong>description</strong> → Complaint details</li>
  <li><strong>status</strong> → <code>open</code> or <code>resolved</code></li>
</ul>

<h2>🌐 API Endpoints</h2>

<h3>1️⃣ Get All Complaints (Public)</h3>
<p><code>GET /complaints</code></p>
<p>Fetches all complaints stored in memory.</p>

<h3>2️⃣ Create a New Complaint (Public)</h3>
<p><code>POST /complaints</code></p>
<p>Request Body (JSON):</p>
<pre><code>
{
  "title": "Water leakage",
  "description": "Pipe leaking in washroom"
}
  </code></pre>

<h3>3️⃣ Resolve a Complaint (Protected)</h3>
<p><code>PUT /complaints/:id/resolve</code></p>
<p>
  Marks the complaint status as <strong>resolved</strong>.
  Protected using Auth Middleware.
</p>

<h3>4️⃣ Delete a Complaint (Protected)</h3>
<p><code>DELETE /complaints/:id</code></p>
<p>Deletes a complaint by ID. Protected using Auth Middleware.</p>

<h2>🛡️ Middleware Used</h2>

<h3>Logger Middleware (App-Level)</h3>
<ul>
  <li>Runs for every request</li>
  <li>Logs HTTP method and URL</li>
</ul>

<h3>Auth Middleware (Router-Level)</h3>
<ul>
  <li>Applied only to protected routes</li>
  <li>Logs <code>Auth checked</code></li>
  <li>Protects resolve and delete routes</li>
</ul>

<h2>🔄 Middleware Execution Order</h2>
<ol>
  <li>Logger Middleware</li>
  <li>Auth Middleware (protected routes only)</li>
  <li>Controller Logic</li>
</ol>

<h2>▶️ How to Run the Server</h2>
<pre><code>
npm install
npm start
  </code></pre>

<p><strong>Expected Output:</strong></p>
<pre><code>
Server running on port 3000
  </code></pre>

<h2>🧪 Testing</h2>
<ul>
  <li>Browser – GET requests</li>
  <li>Postman – POST, PUT, DELETE requests</li>
</ul>

<h2>📌 Conclusion</h2>
<p>
  This project demonstrates a clean and modular Express.js backend architecture using
  routes, controllers, and middleware without any database, focused on learning backend fundamentals.
</p>
