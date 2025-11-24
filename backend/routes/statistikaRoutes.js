const express = require("express");
const router = express.Router();

const {
  getTopIstorijaPoSredstvu,
  getStatistikaStatusaSredstava,
  getTopNabavnaVrijednost,
  getTopAmortizovanaVrijednost,
  getTopKolicina,
} = require("../controllers/statistikaController");

// Istorija po sredstvu za kliniku
router.get(
  "/istorija/:klinika_id/istorija-statistika",
  getTopIstorijaPoSredstvu
);

// Statistika statusa sredstava
router.get(
  "/status/:klinika_id/status-statistika",
  getStatistikaStatusaSredstava
);

// Top nabavna vrijednost sredstava
router.get(
  "/top-nabavna/:klinika_id/nabavna-statistika",
  getTopNabavnaVrijednost
);

// Top amortizovana vrijednost sredstava
router.get(
  "/top-amortizovana/:klinika_id/amortizovana-statistika",
  getTopAmortizovanaVrijednost
);

// Top količina sredstava
router.get("/top-kolicina/:klinika_id/kolicina-statistika", getTopKolicina);

module.exports = router;
