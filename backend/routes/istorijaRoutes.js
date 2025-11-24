const express = require("express");
const router = express.Router();
const {
  getIstorijaPoGrupi,
  getIstorijaPoSredstvu,
} = require("../controllers/istorijaController");

// Istorija po grupi
router.get("/grupa/:grupaId", getIstorijaPoGrupi);

// Istorija po sredstvu
router.get("/sredstvo/:sredstvoId", getIstorijaPoSredstvu);

module.exports = router;
