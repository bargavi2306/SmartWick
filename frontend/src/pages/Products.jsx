import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/Products.css";

function Products() {
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    productName: "",
    type: "",
    scentName: "",
    costPrice: "",
    sellingPrice: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data);
    } catch (error) {
      console.error("Fetch products error:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
      ...(name === "type" && value === "Unscented" ? { scentName: "" } : {}),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/products", formData);

      setFormData({
        productName: "",
        type: "",
        scentName: "",
        costPrice: "",
        sellingPrice: "",
      });

      setShowForm(false);
      fetchProducts();
    } catch (error) {
      console.error("Add product error:", error);
      alert("Failed to add product");
    }
  };

  return (
    <div className="products-container">
      <div className="products-header">
        <div>
          <h1>Products</h1>
          <p className="products-subtitle">
            Manage candle products for The Candle Tales
          </p>
        </div>

        <button className="add-product-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "+ Add Product"}
        </button>
      </div>

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="productName"
            placeholder="Product Name"
            value={formData.productName}
            onChange={handleChange}
            required
          />

          <select name="type" value={formData.type} onChange={handleChange} required>
            <option value="">Select Type</option>
            <option value="Scented">Scented</option>
            <option value="Unscented">Unscented</option>
          </select>

          {formData.type === "Scented" && (
            <input
              type="text"
              name="scentName"
              placeholder="Scent Name"
              value={formData.scentName}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="number"
            name="costPrice"
            placeholder="Cost Price"
            value={formData.costPrice}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="sellingPrice"
            placeholder="Selling Price"
            value={formData.sellingPrice}
            onChange={handleChange}
            required
          />

          <button type="submit" className="save-product-btn">
            Save Product
          </button>
        </form>
      )}

      <div className="product-table-card">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Type</th>
              <th>Scent</th>
              <th>Cost Price</th>
              <th>Selling Price</th>
              <th>Profit / Unit</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">
                  No products added yet
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const profit =
                  Number(product.selling_price) - Number(product.cost_price);

                return (
                  <tr key={product.id}>
                    <td>{product.product_name}</td>
                    <td>{product.type}</td>
                    <td>
  {product.scent_name && product.scent_name.trim() !== ""
    ? product.scent_name
    : "-"}
</td>
                    <td>₹{Number(product.cost_price).toLocaleString()}</td>
                    <td>₹{Number(product.selling_price).toLocaleString()}</td>
                    <td>₹{profit.toLocaleString()}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;