const express = require("express");
const path = require("path");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;
const db = new Database(process.env.DB_FILE || path.join(__dirname, "portfolio.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    tech TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

const count = db.prepare("SELECT COUNT(*) AS total FROM projects").get().total;
if (count === 0) {
  const add = db.prepare("INSERT INTO projects (title, description, tech) VALUES (?, ?, ?)");
  add.run("AI Student Study Assistant", "A student-focused web assistant concept for learning support, study planning, quizzes and note summaries.", "HTML, CSS, JavaScript, AI");
  add.run("AI Insurance Claim Prediction", "A machine-learning project that analyzes insurance claim information and predicts claim review status.", "Python, Machine Learning, Random Forest, Streamlit");
}
const capstoneExists = db.prepare(
  "SELECT id FROM projects WHERE title = ?"
).get("Image Similarity Search Capstone");

if (!capstoneExists) {
  db.prepare(
    "INSERT INTO projects (title, description, tech) VALUES (?, ?, ?)"
  ).run(
    "Image Similarity Search Capstone",
    "A machine learning project that finds similar images by comparing their visual features.",
    "Python, Machine Learning, Streamlit"
  );
}
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/projects", (req, res) => {
  const projects = db.prepare("SELECT id, title, description, tech FROM projects ORDER BY id").all();
  res.json(projects);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Please fill in all fields." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: "Please enter a valid email address." });
  }
  db.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)")
    .run(String(name).trim(), String(email).trim(), String(message).trim());
  res.json({ success: true, message: "Thank you! Your message has been saved." });
});

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
