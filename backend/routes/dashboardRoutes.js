const express = require("express");
const router = express.Router();
const db = require("../database/db");

router.get("/", (req, res) => {
  const sql = `
    SELECT
      (SELECT COALESCE(SUM(total_amount), 0) FROM sales) AS totalRevenue,
      (SELECT COALESCE(SUM(amount), 0) FROM expenses) AS totalExpenses,
      (SELECT COUNT(*) FROM products) AS totalProducts,
      (SELECT COUNT(*) FROM sales) AS totalSales
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Dashboard Error:", err);
      return res.status(500).json({ message: "Dashboard data error" });
    }

    const data = result[0];
    const profit = data.totalRevenue - data.totalExpenses;

    res.json({
      totalRevenue: data.totalRevenue,
      totalExpenses: data.totalExpenses,
      profit,
      totalProducts: data.totalProducts,
      totalSales: data.totalSales,
    });
  });
});

module.exports = router;