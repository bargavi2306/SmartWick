import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/Sales.css";

function Sales() {
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [bill, setBill] = useState(null);
  const [editingSaleId, setEditingSaleId] = useState(null);

  const [formData, setFormData] = useState({
    customerName: "",
    productId: "",
    productName: "",
    quantity: "",
    unitPrice: "",
    totalAmount: "",
    paymentStatus: "",
    saleDate: "",
  });

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");

      const formattedProducts = response.data.data.map((product) => ({
        id: product.id,
        productName: product.product_name,
        type: product.type,
        scentName: product.scent_name,
        costPrice: product.cost_price,
        sellingPrice: product.selling_price,
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.log("Failed to fetch products", error);
    }
  };

  const fetchSales = async () => {
    try {
      const response = await api.get("/sales");

      const formattedSales = response.data.data.map((sale) => ({
        id: sale.id,
        customerName: sale.customer_name,
        productId: sale.product_id,
        productName: sale.product_name,
        quantity: sale.quantity,
        unitPrice: sale.unit_price,
        totalAmount: sale.total_amount,
        paymentStatus: sale.payment_status,
        saleDate: sale.sale_date,
      }));

      setSales(formattedSales);
    } catch (error) {
      console.log("Failed to fetch sales", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSales();
  }, []);

  const resetForm = () => {
    setFormData({
      customerName: "",
      productId: "",
      productName: "",
      quantity: "",
      unitPrice: "",
      totalAmount: "",
      paymentStatus: "",
      saleDate: "",
    });

    setEditingSaleId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "productId") {
      const selectedProduct = products.find(
        (product) => String(product.id) === value
      );

      if (!selectedProduct) return;

      setFormData({
        ...formData,
        productId: value,
        productName: selectedProduct.productName,
        unitPrice: selectedProduct.sellingPrice,
        totalAmount: formData.quantity
          ? Number(formData.quantity) * Number(selectedProduct.sellingPrice)
          : "",
      });

      return;
    }

    if (name === "quantity") {
      setFormData({
        ...formData,
        quantity: value,
        totalAmount: formData.unitPrice
          ? Number(value) * Number(formData.unitPrice)
          : "",
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingSaleId) {
        await api.put(`/sales/${editingSaleId}`, formData);
      } else {
        await api.post("/sales", formData);
      }

      resetForm();
      setShowForm(false);
      fetchSales();
    } catch (error) {
      console.log("Failed to save sale", error);
      alert("Failed to save sale");
    }
  };

  const editSale = (sale) => {
    setFormData({
      customerName: sale.customerName,
      productId: String(sale.productId),
      productName: sale.productName,
      quantity: sale.quantity,
      unitPrice: sale.unitPrice,
      totalAmount: sale.totalAmount,
      paymentStatus: sale.paymentStatus,
      saleDate: String(sale.saleDate).slice(0, 10),
    });

    setEditingSaleId(sale.id);
    setShowForm(true);
  };

  const closeForm = () => {
    resetForm();
    setShowForm(false);
  };

  return (
    <div className="sales-container">
      <div className="sales-header">
        <div>
          <h1>Sales</h1>
          <p className="sales-subtitle">
            Record candle sales and track revenue
          </p>
        </div>

        <button
          className="add-sale-btn"
          onClick={() => (showForm ? closeForm() : setShowForm(true))}
        >
          {showForm ? "Close Form" : "+ Add Sale"}
        </button>
      </div>

      {showForm && (
        <form className="sale-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="customerName"
            placeholder="Customer Name"
            value={formData.customerName}
            onChange={handleChange}
            required
          />

          <select
            name="productId"
            value={formData.productId}
            onChange={handleChange}
            required
          >
            <option value="">Select Product</option>

            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.productName}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="unitPrice"
            placeholder="Unit Price"
            value={formData.unitPrice}
            readOnly
          />

          <input
            type="number"
            name="totalAmount"
            placeholder="Total Amount"
            value={formData.totalAmount}
            readOnly
          />

          <select
            name="paymentStatus"
            value={formData.paymentStatus}
            onChange={handleChange}
            required
          >
            <option value="">Payment Status</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Partial">Partial</option>
          </select>

          <input
            type="date"
            name="saleDate"
            value={formData.saleDate}
            onChange={handleChange}
            required
          />

          <button type="submit" className="save-sale-btn">
            {editingSaleId ? "Update Sale" : "Save Sale"}
          </button>
        </form>
      )}

      <div className="sales-table-card">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Bill</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {sales.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty-row">
                  No sales added yet
                </td>
              </tr>
            ) : (
              sales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.customerName}</td>
                  <td>{sale.productName}</td>
                  <td>{sale.quantity}</td>
                  <td>₹{Number(sale.unitPrice).toLocaleString()}</td>
                  <td>₹{Number(sale.totalAmount).toLocaleString()}</td>
                  <td>{sale.paymentStatus}</td>
                  <td>{String(sale.saleDate).slice(0, 10)}</td>

                  <td>
                    <button className="bill-btn" onClick={() => setBill(sale)}>
                      View
                    </button>
                  </td>

                  <td className="action-buttons">
                    <button
                      className="edit-sale-btn"
                      onClick={() => editSale(sale)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {bill && (
        <div className="bill-overlay">
          <div className="bill-card">
            <h2>SmartWick Bill</h2>
            <p className="bill-tagline">Every Flame Tells a Tale.</p>

            <hr />

            <p>
              <strong>Customer:</strong> {bill.customerName}
            </p>
            <p>
              <strong>Product:</strong> {bill.productName}
            </p>
            <p>
              <strong>Quantity:</strong> {bill.quantity}
            </p>
            <p>
              <strong>Unit Price:</strong> ₹{bill.unitPrice}
            </p>
            <p>
              <strong>Total Amount:</strong> ₹{bill.totalAmount}
            </p>
            <p>
              <strong>Payment:</strong> {bill.paymentStatus}
            </p>
            <p>
              <strong>Date:</strong> {String(bill.saleDate).slice(0, 10)}
            </p>

            <button className="close-bill-btn" onClick={() => setBill(null)}>
              Close Bill
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sales;