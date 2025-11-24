const db = require("../../db");
const insertIstorija = require("../../modules/istorija");

const handleOtpis = (zahtjev, res) => {
  if (!zahtjev.osnovno_sredstvo_id)
    return res.status(400).json({ error: "Osnovno sredstvo nije odabrano" });

  db.query(
    "SELECT * FROM osnovna_sredstva WHERE id = ?",
    [zahtjev.osnovno_sredstvo_id],
    (err, results) => {
      if (err || results.length === 0)
        return res
          .status(500)
          .json({ error: "Osnovno sredstvo nije pronađeno" });

      const original = results[0];
      const aktivno = original.aktivno || 0;
      const ukupno = original.kolicina || 0;
      const otpisano = original.kolicina_otpisano || 0;

      if (aktivno < zahtjev.kolicina)
        return res
          .status(400)
          .json({ error: "Nema dovoljno jedinica za otpis" });

      const poslataKolicina = zahtjev.kolicina;
      const novaAktivna = aktivno - poslataKolicina;
      const novaKolicina = ukupno - poslataKolicina;
      const novaOtpisano = otpisano + poslataKolicina;

      const noviStatus = novaKolicina === 0 ? "Otpisano" : "Aktivno";

      db.query(
        `UPDATE osnovna_sredstva
         SET aktivno = ?, kolicina = ?, kolicina_otpisano = ?, status = ?, vrijeme_dodavanja = NOW()
         WHERE id = ?`,
        [novaAktivna, novaKolicina, novaOtpisano, noviStatus, original.id],
        (err2) => {
          if (err2)
            return res
              .status(500)
              .json({ error: "Greška pri update-u otpisanih sredstava" });

          insertIstorija(
            original.id,
            "Otpis",
            original.status,
            "Otpisano",
            poslataKolicina,
            original.naziv,
            original.skladiste_grupa,
            zahtjev.posiljalac
          );

          res.json({
            message: `Otpisano ${poslataKolicina} jedinica. Aktivno preostalo: ${novaAktivna}, ukupno: ${novaKolicina}.`,
            novoSredstvo: {
              ...original,
              aktivno: novaAktivna,
              kolicina: novaKolicina,
              kolicina_otpisano: novaOtpisano,
              status: "Otpisano",
              vrsta_zahtjeva: "Otpis",
              stari_status: original.status,
              poslata_kolicina: poslataKolicina,
              posiljalac: zahtjev.posiljalac,
            },
          });
        }
      );
    }
  );
};

module.exports = handleOtpis;
