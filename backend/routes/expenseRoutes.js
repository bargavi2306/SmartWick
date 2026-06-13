const express = require("express");
const db = require("../database/db");

const router = express.Router();

router.get("/", (req, res) => {
  const sql = "SELECT * FROM expenses ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch expenses",
      });
    }

    res.json({
      success: true,
      data: results,
    });
  });
});

router.post("/", (req, res) => {
  const { vendor, category, amount, date } = req.body;

  const sql = `
    INSERT INTO expenses
    (expense_name, vendor, category, amount, expense_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  const expenseName = `${category} Expense`;

  db.query(sql, [expenseName, vendor, category, amount, date], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to add expense",
      });
    }

    res.json({
      success: true,
      message: "Expense added successfully",
      expenseId: result.insertId,
    });
  });
});

module.exports = router;