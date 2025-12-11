const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(express.json());
app.use(cors());

// ---------------- GET all movies ----------------
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, rows) => {
    if (err) return res.status(500).json({ error: err });

    // Convert DB snake_case → React camelCase
    const formatted = rows.map(m => ({
      id: m.id,
      title: m.title,
      genre: m.genre,
      description: m.description,
      posterUrl: m.poster_url,
      rating: m.rating
    }));

    res.json(formatted);
  });
});

// ---------------- GET single movie ----------------
app.get("/movies/:id", (req, res) => {
  db.query("SELECT * FROM movies WHERE id = ?", [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    if (rows.length === 0) return res.status(404).json({ error: "Movie not found" });

    const m = rows[0];
    res.json({
      id: m.id,
      title: m.title,
      genre: m.genre,
      description: m.description,
      posterUrl: m.poster_url,
      rating: m.rating
    });
  });
});

// ---------------- ADD movie ----------------
app.post("/movies", (req, res) => {
  const { title, genre, description, posterUrl, rating } = req.body;

  db.query(
    "INSERT INTO movies (title, genre, description, poster_url, rating) VALUES (?, ?, ?, ?, ?)",
    [title, genre, description, posterUrl, rating],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        id: result.insertId,
        title,
        genre,
        description,
        posterUrl,
        rating
      });
    }
  );
});

// ---------------- UPDATE movie ----------------
app.put("/movies/:id", (req, res) => {
  const { title, genre, description, posterUrl, rating } = req.body;

  db.query(
    "UPDATE movies SET title=?, genre=?, description=?, poster_url=?, rating=? WHERE id=?",
    [title, genre, description, posterUrl, rating, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Movie updated" });
    }
  );
});

// ---------------- DELETE movie ----------------
app.delete("/movies/:id", (req, res) => {
  db.query("DELETE FROM movies WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Movie deleted" });
  });
});

// ---------------- START SERVER ----------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});
