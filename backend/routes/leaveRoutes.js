const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");

// CREATE
router.post("/", async (req, res) => {
  try {
    const newLeave = new Leave({
      employeeName: req.body.employeeName,
      reason: req.body.reason,
      fromDate: req.body.fromDate,
      toDate: req.body.toDate,
      status: "Pending"
    });

    const saved = await newLeave.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json(err);
  }
});

// READ
router.get("/", async (req, res) => {
  try {
    const leaves = await Leave.find();
    res.json(leaves);
  } catch (err) {
    res.status(500).json(err);
  }
});

// UPDATE (Admin only)
router.put("/:id", async (req, res) => {
  try {
    if (req.body.role !== "admin") {
      return res.status(403).json({ message: "Only admin can update status" });
    }

    const updatedLeave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(updatedLeave);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE (optional)
router.delete("/:id", async (req, res) => {
  try {
    await Leave.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;