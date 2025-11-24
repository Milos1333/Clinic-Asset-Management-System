const db = require("../db");

const insertIstorija = (
  sredstvo_id,
  radnja,
  stari_status,
  novi_status,
  kolicina,
  komentar,
  skladiste_grupa,
  posiljalac
) => {
  db.query(
    `INSERT INTO sredstva_istorija 
      (sredstvo_id, radnja, stari_status, novi_status, kolicina, datum, komentar, skladiste_grupa, posiljalac)
      VALUES (?, ?, ?, ?, ?, NOW(), ?, ?, ?)`,
    [
      sredstvo_id,
      radnja,
      stari_status,
      novi_status,
      kolicina,
      komentar,
      skladiste_grupa,
      posiljalac,
    ],
    (err) => {
      if (err) console.error("Greška pri upisu u istoriju:", err);
    }
  );
};

module.exports = insertIstorija;
