const db = require("../db");

// INDEX
const index = (req, res) => {
  const sql = "SELECT * FROM movies";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });

    res.json(results);
  });
};

// SHOW
const show = (req, res) => {
  const { id } = req.params;

  const movieSql = "SELECT * FROM movies WHERE id = ?";

  db.query(movieSql, [id], (err, movieResults) => {
    if (err) return res.status(500).json({ error: err });

    if (movieResults.length === 0) {
      return res.status(404).json({ error: "Film non trovato" });
    }

    const movie = movieResults[0];

    const reviewsSql = "SELECT * FROM reviews WHERE movie_id = ?";

    db.query(reviewsSql, [id], (err, reviewResults) => {
      if (err) return res.status(500).json({ error: err });

      movie.reviews = reviewResults;

      res.json(movie);
    });
  });
};

module.exports = { index, show };
