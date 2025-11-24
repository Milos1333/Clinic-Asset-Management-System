const db = require("../db");

// Top 10 sredstava po broju istorija
const getTopIstorijaPoSredstvu = (req, res) => {
  const { klinika_id } = req.params;

  const query = `
    SELECT sredstva_istorija.sredstvo_id,
           sredstva_istorija.komentar,
           COUNT(sredstva_istorija.id) AS broj_istorija
    FROM sredstva_istorija
    WHERE sredstva_istorija.skladiste_grupa = ?
    GROUP BY sredstva_istorija.sredstvo_id,
             sredstva_istorija.komentar
    HAVING broj_istorija > 0
    ORDER BY broj_istorija DESC
    LIMIT 10;
  `;

  db.query(query, [klinika_id], (err, results) => {
    if (err) {
      console.error("Greška pri izvršavanju upita:", err);
      return res.status(500).json({ error: "Greška pri dohvaćanju podataka" });
    }

    res.json(results);
  });
};

// Statistika po statusima
const getStatistikaStatusaSredstava = (req, res) => {
  const { klinika_id } = req.params;

  const query = `
    SELECT
      SUM(CASE WHEN status = 'Aktivno' THEN 1 ELSE 0 END) AS aktivno,
      SUM(CASE WHEN status = 'Na popravci' THEN 1 ELSE 0 END) AS na_popravci,
      SUM(CASE WHEN status = 'Otpisano' THEN 1 ELSE 0 END) AS otpisano
    FROM osnovna_sredstva
    WHERE skladiste_grupa = ?
  `;

  db.query(query, [klinika_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results[0]);
  });
};

// Top 10 sredstava po nabavnoj vrijednosti
const getTopNabavnaVrijednost = (req, res) => {
  const { klinika_id } = req.params;

  const query = `
    SELECT id, naziv, skladiste_grupa, skladiste_grupa_naziv, nabavna_vrijednost
    FROM osnovna_sredstva
    WHERE skladiste_grupa = ? AND nabavna_vrijednost > 0
    ORDER BY nabavna_vrijednost DESC
    LIMIT 10
  `;

  db.query(query, [klinika_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Top 10 sredstava po amortizovanoj vrijednosti
const getTopAmortizovanaVrijednost = (req, res) => {
  const { klinika_id } = req.params;

  const query = `
    SELECT id, naziv, skladiste_grupa, skladiste_grupa_naziv, nabavna_vrijednost, amortizovana_vrijednost
    FROM osnovna_sredstva
    WHERE skladiste_grupa = ? AND amortizovana_vrijednost > 0
    ORDER BY amortizovana_vrijednost DESC
    LIMIT 10
  `;

  db.query(query, [klinika_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Top 10 sredstava po količini
const getTopKolicina = (req, res) => {
  const { klinika_id } = req.params;

  const query = `
    SELECT id, naziv, skladiste_grupa, skladiste_grupa_naziv, kolicina
    FROM osnovna_sredstva
    WHERE skladiste_grupa = ? AND kolicina > 0
    ORDER BY kolicina DESC
    LIMIT 10
  `;

  db.query(query, [klinika_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

module.exports = {
  getTopIstorijaPoSredstvu,
  getStatistikaStatusaSredstava,
  getTopNabavnaVrijednost,
  getTopAmortizovanaVrijednost,
  getTopKolicina,
};
