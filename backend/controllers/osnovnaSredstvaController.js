const db = require("../db");
const insertIstorija = require("../modules/istorija");

// Dohvati sve jedinstvene grupe skladišta
const getSveGrupe = (req, res) => {
  const query = `SELECT DISTINCT skladiste_grupa, skladiste_grupa_naziv FROM osnovna_sredstva`;
  db.query(query, (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Greška pri čitanju skladišta/grupa" });
    res.json(results);
  });
};

// Dohvati sva sredstva po grupi
const getSredstvaPoGrupi = (req, res) => {
  const { grupaId } = req.params;
  const query = `
    SELECT * FROM osnovna_sredstva
    WHERE skladiste_grupa = ?
    ORDER BY vrijeme_dodavanja DESC
  `;
  db.query(query, [grupaId], (err, results) => {
    if (err)
      return res
        .status(500)
        .json({ error: "Greška pri čitanju osnovnih sredstava" });
    res.json(results);
  });
};

// Dohvati samo aktivna sredstva po grupi
const getAktivnaSredstvaPoGrupi = (req, res) => {
  const { grupaId } = req.params;
  db.query(
    `SELECT * FROM osnovna_sredstva WHERE skladiste_grupa = ? AND LOWER(status) = 'aktivno' ORDER BY vrijeme_dodavanja DESC`,
    [grupaId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
};

// Promijeni status sredstva (otpis, popravka, vraćanje)
const promijeniStatusSredstva = (req, res) => {
  const { id } = req.params;
  const { radnja, kolicina } = req.body;

  if (!radnja || !kolicina)
    return res.status(400).json({ error: "Nedostaju podaci" });

  let noviStatus;
  switch (radnja) {
    case "otpis":
      noviStatus = "Otpisano";
      break;
    case "popravka":
      noviStatus = "Na popravci";
      break;
    case "vracanje":
      noviStatus = "Aktivno";
      break;
    default:
      return res.status(400).json({ error: "Nepoznata radnja" });
  }

  // Dohvati trenutno stanje sredstva
  db.query(
    "SELECT * FROM osnovna_sredstva WHERE id = ?",
    [id],
    (err, results) => {
      if (err || results.length === 0)
        return res.status(404).json({ error: "Sredstvo nije pronađeno" });

      const s = results[0];
      let novaAktivna = s.kolicina || 0;
      let novaNaPopravci = s.kolicina_na_popravci || 0;
      let novaOtpisana = s.kolicina_otpisano || 0;

      let istorijaStariStatus;
      let istorijaNoviStatus = noviStatus;

      if (radnja === "popravka") {
        if (s.kolicina >= kolicina) {
          novaAktivna -= kolicina;
          novaNaPopravci += kolicina;
          istorijaStariStatus = "Aktivno";
        } else {
          novaNaPopravci += kolicina;
          istorijaStariStatus = "Na popravci";
        }
      } else if (radnja === "vracanje") {
        novaNaPopravci -= kolicina;
        novaAktivna += kolicina;
        istorijaStariStatus = "Na popravci";
      } else if (radnja === "otpis") {
        if (s.kolicina >= kolicina) {
          novaAktivna -= kolicina;
          istorijaStariStatus = "Aktivno";
        } else {
          novaNaPopravci -= kolicina;
          istorijaStariStatus = "Na popravci";
        }
        novaOtpisana += kolicina;
      }

      // Sigurnosna provjera da količina ne ide ispod 0
      novaAktivna = Math.max(0, novaAktivna);
      novaNaPopravci = Math.max(0, novaNaPopravci);
      novaOtpisana = Math.max(0, novaOtpisana);

      // Update baze
      db.query(
        `UPDATE osnovna_sredstva 
       SET kolicina = ?, kolicina_na_popravci = ?, kolicina_otpisano = ?, status = ?, vrijeme_dodavanja = NOW()
       WHERE id = ?`,
        [novaAktivna, novaNaPopravci, novaOtpisana, noviStatus, id],
        (updateErr) => {
          if (updateErr)
            return res
              .status(500)
              .json({ error: "Greška pri update-u sredstva" });

          insertIstorija(
            id,
            radnja === "popravka"
              ? "Slanje na popravku"
              : radnja === "vracanje"
              ? "Vraćanje sa popravke"
              : "Otpis",
            istorijaStariStatus,
            istorijaNoviStatus,
            kolicina,
            s.naziv,
            s.skladiste_grupa
          );

          // Odgovor klijentu
          res.json({
            ...s,
            kolicina: novaAktivna,
            kolicina_na_popravci: novaNaPopravci,
            kolicina_otpisano: novaOtpisana,
            status: noviStatus,
            radnja,
            stari_status: istorijaStariStatus,
            novi_status: istorijaNoviStatus,
            poslata_kolicina: kolicina,
            datum: new Date(),
          });
        }
      );
    }
  );
};

module.exports = {
  getSveGrupe,
  getSredstvaPoGrupi,
  getAktivnaSredstvaPoGrupi,
  promijeniStatusSredstva,
};
