const express = require("express");
const router = express.Router();

const {
  kreirajZahtjev,
  getZahtjeviPoGrupi,
  promijeniStatusZahtjeva,
  azurirajZahtjev,
} = require("../controllers/zahtjeviController");

// Kreiranje novog zahtjeva
router.post("/", kreirajZahtjev);

// Dohvatanje zahtjeva po grupi
router.get("/grupa/:grupaId", getZahtjeviPoGrupi);

// Promjena statusa zahtjeva
router.patch("/:id/status", promijeniStatusZahtjeva);

router.patch("/:id", azurirajZahtjev);

module.exports = router;
