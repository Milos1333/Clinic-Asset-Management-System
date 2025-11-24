const express = require("express");
const router = express.Router();

const {
  getSveGrupe,
  getSredstvaPoGrupi,
  getAktivnaSredstvaPoGrupi,
  promijeniStatusSredstva,
} = require("../controllers/osnovnaSredstvaController");

// Sve grupe skladišta
router.get("/skladista-grupe", getSveGrupe);

// Sredstva po grupi
router.get("/grupa/:grupaId", getSredstvaPoGrupi);

// Promjena statusa sredstva
router.patch("/:id/status", promijeniStatusSredstva);

module.exports = router;
