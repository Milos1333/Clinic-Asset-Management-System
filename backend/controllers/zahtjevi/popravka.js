const db = require("../../db");
const insertIstorija = require("../../modules/istorija");

const handlePopravka = (zahtjev, res) => {
  console.log(zahtjev);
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
      const poslataKolicina = Math.min(zahtjev.kolicina, original.kolicina);

      if (poslataKolicina <= 0)
        return res
          .status(400)
          .json({ error: "Nema dovoljno jedinica za popravku" });

      const novaAktivna = original.kolicina - poslataKolicina;
      const novaNaPopravci =
        (original.kolicina_na_popravci || 0) + poslataKolicina;

      const noviStatus =
        novaAktivna > 0
          ? "Aktivno"
          : novaNaPopravci > 0
          ? "Na popravci"
          : original.kolicina_otpisano > 0
          ? "Otpisano"
          : "Neaktivno";

      const ukupnoAktivno = novaAktivna + novaNaPopravci;

      db.query(
        `UPDATE osnovna_sredstva
         SET kolicina = ?, kolicina_na_popravci = ?, aktivno = ?, status = ?, vrijeme_dodavanja = NOW()
         WHERE id = ?`,
        [novaAktivna, novaNaPopravci, ukupnoAktivno, noviStatus, original.id],
        (err2) => {
          if (err2)
            return res
              .status(500)
              .json({ error: "Greška pri update-u popravke" });

          insertIstorija(
            original.id,
            "Slanje na popravku",
            original.status,
            "Na popravci",
            poslataKolicina,
            original.naziv,
            original.skladiste_grupa,
            zahtjev.posiljalac
          );

          res.json({
            message: `Zahtjev prihvaćen, ${poslataKolicina} jedinica na popravci`,
            novoSredstvo: {
              ...original,
              status: "Na popravci",
              kolicina: novaAktivna,
              kolicina_na_popravci: novaNaPopravci,
              vrsta_zahtjeva: "Slanje na popravku",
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

module.exports = handlePopravka;
