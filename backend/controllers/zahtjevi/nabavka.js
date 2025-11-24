const db = require("../../db");
const insertIstorija = require("../../modules/istorija");
const generisiJedinstveniId = require("../../modules/jedinstveniId");

const handleNabavka = async (zahtjev, res) => {
  const noviStatus = "Aktivno";
  const kolicina = zahtjev.kolicina || 0;

  try {
    const newId = await generisiJedinstveniId();

    db.query(
      `INSERT INTO osnovna_sredstva
        (id, naziv, skladiste_grupa, skladiste_grupa_naziv, kolicina, aktivno, vrsta_osnovnog_sredstva, nabavna_vrijednost, amortizovana_vrijednost, status, vrijeme_dodavanja)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        newId,
        zahtjev.naziv_sredstva,
        zahtjev.skladiste_grupa,
        zahtjev.naziv_klinike,
        kolicina,
        kolicina,
        zahtjev.vrsta_osnovnog_sredstva,
        zahtjev.nabavna_vrijednost || 0,
        zahtjev.amortizovana_vrijednost || 0,
        noviStatus,
      ],
      (err) => {
        if (err) {
          console.error("Detaljna greška pri nabavci:", err);
          return res
            .status(500)
            .json({ error: "Greška pri dodavanju sredstva" });
        }

        insertIstorija(
          newId,
          "Nabavka",
          "Nije postojalo",
          noviStatus,
          kolicina,
          zahtjev.naziv_sredstva,
          zahtjev.skladiste_grupa,
          zahtjev.posiljalac
        );

        const novoSredstvo = {
          id: newId,
          naziv: zahtjev.naziv_sredstva,
          vrsta_zahtjeva: "Nabavka",
          stari_status: "Nije postojalo",
          vrsta_osnovnog_sredstva:
            zahtjev.vrsta_osnovnog_sredstva || "Nepoznato",
          kolicina,
          kolicina_na_popravci: 0,
          kolicina_otpisano: 0,
          skladiste_grupa: zahtjev.skladiste_grupa,
          skladiste_grupa_naziv: zahtjev.naziv_klinike,
          nabavna_vrijednost: (zahtjev.nabavna_vrijednost || 0).toFixed(2),
          amortizovana_vrijednost: (
            zahtjev.amortizovana_vrijednost || 0
          ).toFixed(2),
          status: noviStatus,
          poslata_kolicina: kolicina,
        };

        res.json({
          message: "Zahtjev prihvaćen i dodano novo sredstvo",
          novoSredstvo,
        });
      }
    );
  } catch (error) {
    console.error("Greška pri generisanju ID-a:", error);
    res.status(500).json({ error: "Greška pri generisanju ID-a" });
  }
};

module.exports = handleNabavka;
