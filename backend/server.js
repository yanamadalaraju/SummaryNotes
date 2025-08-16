const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// Allow CORS for frontend running on localhost:3000
app.use(cors({ origin: "http://localhost:3000" }));

app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "sharvani"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

app.post("/save-content", (req, res) => {
  const { content } = req.body;
  db.query(
    "INSERT INTO notes (id, content) VALUES (1, ?) ON DUPLICATE KEY UPDATE content = VALUES(content)",
    [content],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Content saved successfully" });
    }
  );
});

app.get("/get-content", (req, res) => {
  db.query("SELECT content FROM notes ORDER BY id DESC LIMIT 1", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0] || { content: "" });
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
