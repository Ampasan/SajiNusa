const express = require("express");
const router = express.Router();

const {
  getResep,
  createResep,
  deleteResep,
  updateResep,
} = require("../controllers/resepController");

const {
  validateResep,
  validateUpdateResep,
} = require("../middlewares/validateResep");

router.get("/", getResep);
router.post("/", validateResep, createResep);
router.patch("/:id", validateUpdateResep, updateResep);
router.delete("/:id", deleteResep);

module.exports = router;
