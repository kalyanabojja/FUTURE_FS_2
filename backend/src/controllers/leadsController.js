const db = require("../config/db.js");

const getAllLeads = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM leads ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createLead = async (req, res) => {
  try {
    const { name, email, phone, source, status, notes } = req.body;
    const [result] = await db.query(
      "INSERT INTO leads (name, email, phone, source, status, notes) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, phone, source, status || "New", notes]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateLead = async (req, res) => {
  try {
    const { name, email, phone, source, status, notes } = req.body;
    await db.query(
      "UPDATE leads SET name=?, email=?, phone=?, source=?, status=?, notes=? WHERE id=?",
      [name, email, phone, source, status, notes, req.params.id]
    );
    res.json({ id: req.params.id, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteLead = async (req, res) => {
  try {
    await db.query("DELETE FROM leads WHERE id=?", [req.params.id]);
    res.json({ message: "Lead deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllLeads, createLead, updateLead, deleteLead };