const express = require("express");
const db = require("../database/db");

const router = express.Router();

router.get("/", (req, res) => {
  const sql = "SELECT * FROM sales ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch sales",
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
    customerName,
    productId,
    productName,
    quantity,
    unitPrice,
    totalAmount,
    paymentStatus,
    saleDate,
  } = req.body;

  const sql = `
    INSERT INTO sales
    (
      customer_name,
      product_id,
      product_name,
      quantity,
      unit_price,
      total_amount,
      payment_status,
      sale_date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      customerName,
      productId,
      productName,
      quantity,
      unitPrice,
      totalAmount,
      paymentStatus,
      saleDate,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to add sale",
        });
      }

      res.json({
        success: true,
        message: "Sale added successfully",
        saleId: result.insertId,
      });
    }
  );
});

router.put("/:id", (req, res) => {
  const { id } = req.params;

  const {
    customerName,
    productId,
    productName,
    quantity,
    unitPrice,
    totalAmount,
    paymentStatus,
    saleDate,
  } = req.body;

  const sql = `
    UPDATE sales
    SET
      customer_name = ?,
      product_id = ?,
      product_name = ?,
      quantity = ?,
      unit_price = ?,
      total_amount = ?,
      payment_status = ?,
      sale_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      customerName,
      productId,
      productName,
      quantity,
      unitPrice,
      totalAmount,
      paymentStatus,
      saleDate,
      id,
    ],
    (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to update sale",
        });
      }

      res.json({
        success: true,
        message: "Sale updated successfully",
      });
    }
  );
});

module.exports = router;