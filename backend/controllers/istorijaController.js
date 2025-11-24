const db = require("../db");

// Dohvat istorije po grupi
const getIstorijaPoGrupi = (req, res) => {
  const { grupaId } = req.params;

  const query = `
    SELECT *
    FROM sredstva_istorija
    WHERE skladiste_grupa = ?
    ORDER BY datum DESC
  `;

  db.query(query, [grupaId], (err, results) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({
        error: "Greška pri dohvaćanju istorije po grupi",
        details: err,
      });
    }
    res.json(results);
  });
};

// Dohvat istorije po sredstvu
const getIstorijaPoSredstvu = (req, res) => {
  const { sredstvoId } = req.params;
  const query = `
    SELECT *
    FROM sredstva_istorija
    WHERE sredstvo_id = ?
    ORDER BY datum DESC
  `;
  db.query(query, [sredstvoId], (err, results) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({
        error: "Greška pri dohvaćanju istorije sredstva",
        details: err,
      });
    }
    res.json(results);
  });
};

module.exports = { getIstorijaPoGrupi, getIstorijaPoSredstvu };
