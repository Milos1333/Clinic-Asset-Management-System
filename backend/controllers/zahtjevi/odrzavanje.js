const db = require("../../db");
const insertIstorija = require("../../modules/istorija");

// Obrada zahtjeva za održavanje sredstva
const handleOdrzavanje = (zahtjev, res) => {
  if (!zahtjev.osnovno_sredstvo_id) {
    return res.status(400).json({ error: "Osnovno sredstvo nije odabrano" });
  }

  const noviStatus = "Aktivno";

  db.query(
    "SELECT * FROM osnovna_sredstva WHERE id = ?",
    [zahtjev.osnovno_sredstvo_id],
    (err, results) => {
      if (err || results.length === 0)
        return res.status(404).json({ error: "Sredstvo nije pronađeno" });

      const original = results[0];

      db.query(
        "UPDATE osnovna_sredstva SET status = ?, vrijeme_dodavanja = NOW() WHERE id = ?",
        [noviStatus, zahtjev.osnovno_sredstvo_id],
        (err2) => {
          if (err2)
            return res.status(500).json({ error: "Greška pri update-u" });

          insertIstorija(
            zahtjev.osnovno_sredstvo_id,
            "Održavanje",
            original.status,
            noviStatus,
            zahtjev.kolicina,
            original.naziv,
            original.skladiste_grupa,
            zahtjev.posiljalac
          );

          const novoSredstvo = {
            ...original,
            status: noviStatus,
            vrsta_zahtjeva: "Održavanje",
            stari_status: original.status,
            poslata_kolicina: zahtjev.kolicina,
            posiljalac: zahtjev.posiljalac,
          };

          res.json({
            message: "Sredstvo poslato na održavanje",
            novoSredstvo,
          });
        }
      );
    }
  );
};

module.exports = handleOdrzavanje;
