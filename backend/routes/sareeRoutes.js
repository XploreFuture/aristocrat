const express = require("express");
const router = express.Router();

const {
  createSaree,
  getSarees,
  getSingleSaree,
  updateSaree,
  deleteSaree,
} = require("../controllers/sareeController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getSarees);
router.get("/:slug", getSingleSaree);

router.post("/", protect, adminOnly, createSaree);
router.put("/:id", protect, adminOnly, updateSaree);
router.delete("/:id", protect, adminOnly, deleteSaree);

module.exports = router;