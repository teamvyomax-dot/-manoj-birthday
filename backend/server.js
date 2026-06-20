const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const WISHES_FILE = path.join(__dirname, 'wishes.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

function readWishes() {
  try {
    const data = fs.readFileSync(WISHES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeWishes(wishes) {
  fs.writeFileSync(WISHES_FILE, JSON.stringify(wishes, null, 2));
}

// Get all birthday wishes, newest first
app.get('/api/wishes', (req, res) => {
  res.json(readWishes());
});

// Add a new birthday wish
app.post('/api/wishes', (req, res) => {
  const { name, message } = req.body || {};

  if (!name || !message || !name.trim() || !message.trim()) {
    return res.status(400).json({ error: 'A name and message are both required.' });
  }

  const wishes = readWishes();
  const newWish = {
    id: Date.now().toString(),
    name: name.trim().slice(0, 60),
    message: message.trim().slice(0, 500),
    createdAt: new Date().toISOString(),
  };

  wishes.unshift(newWish);
  writeWishes(wishes);
  res.status(201).json(newWish);
});

// Delete a wish (handy for removing test/spam entries)
app.delete('/api/wishes/:id', (req, res) => {
  const wishes = readWishes();
  const filtered = wishes.filter((w) => w.id !== req.params.id);
  if (filtered.length === wishes.length) {
    return res.status(404).json({ error: 'Wish not found.' });
  }
  writeWishes(filtered);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Manoj's birthday surprise is live -> http://localhost:${PORT}`);
});
