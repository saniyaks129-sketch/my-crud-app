require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const db = new Database('database.db');

// Create database table if it does not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS sets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise TEXT NOT NULL,
    weight REAL NOT NULL,
    reps INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Health Check Route (Required for Render deployment verification)
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 1. CREATE: POST /items
app.post('/items', (req, res) => {
  const { exercise, weight, reps } = req.body;
  if (!exercise || weight === undefined || reps === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const stmt = db.prepare('INSERT INTO sets (exercise, weight, reps) VALUES (?, ?, ?)');
  const info = stmt.run(exercise, weight, reps);

  const newRecord = db.prepare('SELECT * FROM sets WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(newRecord);
});

// 2. READ: GET /items
app.get('/items', (req, res) => {
  const stmt = db.prepare('SELECT * FROM sets ORDER BY created_at DESC');
  const items = stmt.all();
  res.json(items);
});

// 3. UPDATE: PUT /items/:id
app.put('/items/:id', (req, res) => {
  const { id } = req.params;
  const { exercise, weight, reps } = req.body;

  const stmt = db.prepare('UPDATE sets SET exercise = ?, weight = ?, reps = ? WHERE id = ?');
  const info = stmt.run(exercise, weight, reps, id);

  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const updatedRecord = db.prepare('SELECT * FROM sets WHERE id = ?').get(id);
  res.json(updatedRecord);
});

// 4. DELETE: DELETE /items/:id
app.delete('/items/:id', (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare('DELETE FROM sets WHERE id = ?');
  const info = stmt.run(id);

  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.json({ message: 'Item deleted successfully', id: Number(id) });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});