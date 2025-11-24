const db = require("../db");

const handlePopravka = require("./zahtjevi/popravka");
const handleOtpis = require("./zahtjevi/otpis");
const handleOdrzavanje = require("./zahtjevi/odrzavanje");
const handleNabavka = require("./zahtjevi/nabavka");

// Kreira novi zahtjev
const kreirajZahtjev = (req, res) => {
  const {
    osnovno_sredstvo_id,
    naziv_sredstva,
    vrsta_osnovnog_sredstva,
    vrsta_zahtjeva,
    kolicina,
    opis,
    posiljalac,
    naziv_klinike,
    skladiste_grupa,
  } = req.body;

  const query = `
    INSERT INTO zahtjevi (
      osnovno_sredstvo_id,
      naziv_sredstva,
      vrsta_osnovnog_sredstva,
      vrsta_zahtjeva,
      kolicina,
      opis,
      posiljalac,
      naziv_klinike,
      vrijeme,
      skladiste_grupa,
      status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, 'Na čekanju')
  `;

  db.query(
    query,
    [
      osnovno_sredstvo_id || null,
      naziv_sredstva,
      vrsta_osnovnog_sredstva || null,
      vrsta_zahtjeva,
      kolicina,
      opis || "Nema opisa",
      posiljalac,
      naziv_klinike,
      skladiste_grupa,
    ],
    (err, result) => {
      if (err) {
        console.error("Greška pri dodavanju zahtjeva:", err);
        return res.status(500).json({ error: "Greška pri dodavanju zahtjeva" });
      }

      const noviZahtjev = {
        id: result.insertId,
        osnovno_sredstvo_id: osnovno_sredstvo_id || null,
        naziv_sredstva,
        vrsta_osnovnog_sredstva: vrsta_osnovnog_sredstva || null,
        vrsta_zahtjeva,
        kolicina,
        opis: opis || "Nema opisa",
        posiljalac,
        naziv_klinike,
        vrijeme: new Date(),
        skladiste_grupa,
        status: "Na čekanju",
      };

      res.json(noviZahtjev);
    }
  );
};

// Dohvata zahtjeve po grupi
const getZahtjeviPoGrupi = (req, res) => {
  const { grupaId } = req.params;

  const query = `
    SELECT *
    FROM zahtjevi z
    WHERE z.skladiste_grupa = ?
    ORDER BY z.vrijeme DESC
  `;

  db.query(query, [grupaId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Greška pri učitavanju zahtjeva" });
    }
    res.json(results);
  });
};

// Mijenja status zahtjeva
const promijeniStatusZahtjeva = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query("SELECT * FROM zahtjevi WHERE id = ?", [id], (err, results) => {
    if (err || results.length === 0) {
      return res.status(500).json({ error: "Zahtjev nije pronađen" });
    }

    const zahtjev = results[0];

    db.query(
      "UPDATE zahtjevi SET status = ? WHERE id = ?",
      [status, id],
      (err2) => {
        if (err2) {
          console.error("Greška pri update-u statusa:", err2);
          return res
            .status(500)
            .json({ error: "Greška pri update-u zahtjeva" });
        }

        // Ako je zahtjev prihvaćen, poziva odgovarajuću funkciju
        if (status === "Prihvaćeno") {
          switch (zahtjev.vrsta_zahtjeva) {
            case "Popravka":
              handlePopravka(zahtjev, res);
              break;
            case "Otpis":
              handleOtpis(zahtjev, res);
              break;
            case "Održavanje":
              handleOdrzavanje(zahtjev, res);
              break;
            case "Nabavka":
              handleNabavka(zahtjev, res);
              break;
            default:
              res.json({
                message:
                  "Status zahtjeva promijenjen, ali nije prepoznata vrsta",
              });
          }
        } else {
          res.json({ message: "Status zahtjeva uspješno promijenjen!" });
        }
      }
    );
  });
};

// Ažurira polja zahtjeva
const azurirajZahtjev = (req, res) => {
  const { id } = req.params;
  const updatedFields = req.body;

  if (!updatedFields || Object.keys(updatedFields).length === 0) {
    return res.status(400).json({ error: "Nema polja za ažuriranje" });
  }

  const dioZaAzuriranje = Object.keys(updatedFields)
    .map((key) => `${key} = ?`)
    .join(", ");

  const values = Object.values(updatedFields);

  db.query(
    `UPDATE zahtjevi SET ${dioZaAzuriranje} WHERE id = ?`,
    [...values, id],
    (err, result) => {
      if (err) {
        console.error("Greška pri ažuriranju zahtjeva:", err);
        return res
          .status(500)
          .json({ error: "Greška pri ažuriranju zahtjeva" });
      }

      db.query("SELECT * FROM zahtjevi WHERE id = ?", [id], (err2, results) => {
        if (err2 || results.length === 0) {
          return res
            .status(500)
            .json({ error: "Greška pri dohvaćanju ažuriranog zahtjeva" });
        }
        res.json(results[0]);
      });
    }
  );
};

module.exports = {
  kreirajZahtjev,
  getZahtjeviPoGrupi,
  promijeniStatusZahtjeva,
  azurirajZahtjev,
};
