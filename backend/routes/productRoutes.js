const express = require("express");
const db = require("../database/db");

const router = express.Router();

router.get("/", (req, res) => {
  const sql = "SELECT * FROM products ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch products",
      });
    }

    res.json({
      success: true,
      data: results,
    });
  });
});

router.post("/", (req, res) => {
  const {
    productName,
    type,
    scentName,
    costPrice,
    sellingPrice,
  } = req.body;

  const sql = `
    INSERT INTO products 
    (product_name, type, scent_name, cost_price, selling_price)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [productName, type, scentName || null, costPrice, sellingPrice],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to add product",
        });
      }

      res.json({
        success: true,
        message: "Product added successfully",
        productId: result.insertId,
      });
    }
  );
});
module.exports = router;