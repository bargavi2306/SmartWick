const express = require("express");
const router = express.Router();
const db = require("../database/db");

router.get("/", (req, res) => {
  const monthlySalesQuery = `
    SELECT 
      DATE_FORMAT(sale_date, '%b') AS month,
      COALESCE(SUM(total_amount), 0) AS revenue
    FROM sales
    WHERE sale_date IS NOT NULL
    GROUP BY MONTH(sale_date), DATE_FORMAT(sale_date, '%b')
    ORDER BY MONTH(sale_date)
  `;

  const expenseCategoryQuery = `
    SELECT 
      COALESCE(category, 'Uncategorized') AS category,
      COALESCE(SUM(amount), 0) AS total
    FROM expenses
    GROUP BY COALESCE(category, 'Uncategorized')
  `;

  const revenueExpenseQuery = `
    SELECT
      (SELECT COALESCE(SUM(total_amount), 0) FROM sales) AS revenue,
      (SELECT COALESCE(SUM(amount), 0) FROM expenses) AS expenses
  `;

  db.query(monthlySalesQuery, (err, monthlySales) => {
    if (err) {
      console.error("Monthly Sales Error:", err);
      return res.status(500).json({ message: "Monthly sales error" });
    }

    db.query(expenseCategoryQuery, (err, expenseCategories) => {
      if (err) {
        console.error("Expense Category Error:", err);
        return res.status(500).json({ message: "Expense category error" });
      }

      db.query(revenueExpenseQuery, (err, revenueExpense) => {
        if (err) {
          console.error("Revenue Expense Error:", err);
          return res.status(500).json({ message: "Revenue expense error" });
        }

        res.json({
          monthlySales: monthlySales || [],
          expenseCategories: expenseCategories || [],
          revenueExpense: [
            {
              name: "Revenue",
              value: Number(revenueExpense[0].revenue) || 0,
            },
            {
              name: "Expenses",
              value: Number(revenueExpense[0].expenses) || 0,
            },
          ],
        });
      });
    });
  });
});

module.exports = router;