const express = require("express");
const { getAllLeads, createLead, updateLead, deleteLead } = require("../controllers/leadsController.js");
const authMiddleware = require("../middlewares/auth.js");

const router = express.Router();

router.get("/", authMiddleware, getAllLeads);
router.post("/", authMiddleware, createLead);
router.put("/:id", authMiddleware, updateLead);
router.delete("/:id", authMiddleware, deleteLead);

module.exports = router;