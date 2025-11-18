// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const movies = [
  { id: 1, title: "The Shawshank Redemption", genre: "Drama", releaseYear: 1994, isClassic: true, director: "Frank Darabont" },
  { id: 2, title: "Pulp Fiction", genre: "Crime", releaseYear: 1994, isClassic: true, director: "Quentin Tarantino" },
  { id: 3, title: "The Matrix", genre: "Sci-Fi", releaseYear: 1999, isClassic: true, director: "Lana Wachowski & Lilly Wachowski" },
  { id: 4, title: "Inception", genre: "Sci-Fi", releaseYear: 2010, isClassic: false, director: "Christopher Nolan" },
  { id: 5, title: "The Dark Knight", genre: "Action", releaseYear: 2008, isClassic: false, director: "Christopher Nolan" },
  { id: 6, title: "The Grand Budapest Hotel", genre: "Comedy", releaseYear: 2014, isClassic: false, director: "Wes Anderson" }
];

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// GET /movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

// GET /movies/classics
app.get('/movies/classics', (req, res) => {
  const classics = movies.filter(m => m.isClassic === true);
  res.json(classics);
});

// GET /movies/genres
app.get('/movies/genres', (req, res) => {
  const genreMap = movies.reduce((acc, m) => {
    acc[m.genre] = (acc[m.genre] || 0) + 1;
    return acc;
  }, {});
  const genres = Object.entries(genreMap).map(([name, movieCount]) => ({ name, movieCount }));
  res.json({ genres });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}. Visit http://localhost:${PORT}`);
});
