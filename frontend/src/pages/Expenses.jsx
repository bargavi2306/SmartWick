import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/Expenses.css";

function Expenses() {
  const [showForm, setShowForm] = useState(false);
  const [expenses, setExpenses] = useState([]);

  const [formData, setFormData] = useState({
    vendor: "",
    date: "",
    items: [
      {
        category: "",
        amount: "",
      },
    ],
  });

  const fetchExpenses = async () => {
    try {
      const response = await api.get("/expenses");

      const formattedExpenses = response.data.data.map((expense) => ({
        id: expense.id,
        name: expense.expense_name,
        vendor: expense.vendor,
        category: expense.category,
        amount: expense.amount,
        date: expense.expense_date,
      }));

      setExpenses(formattedExpenses);
    } catch (error) {
      console.log("Failed to fetch expenses", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleMainChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleItemChange = (index, e) => {
    const updatedItems = [...formData.items];
    updatedItems[index][e.target.name] = e.target.value;

    setFormData({
      ...formData,
      items: updatedItems,
    });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        {
          category: "",
          amount: "",
        },
      ],
    });
  };

  const removeItem = (index) => {
    const updatedItems = formData.items.filter((_, i) => i !== index);

    setFormData({
      ...formData,
      items: updatedItems,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      for (const item of formData.items) {
        await api.post("/expenses", {
          vendor: formData.vendor,
          date: formData.date,
          category: item.category,
          amount: item.amount,
        });
      }

      setFormData({
        vendor: "",
        date: "",
        items: [
          {
            category: "",
            amount: "",
          },
        ],
      });

      setShowForm(false);
      fetchExpenses();
    } catch (error) {
      console.log("Failed to add expenses", error);
      alert("Failed to add expenses");
    }
  };

  return (
    <div className="expenses-container">
      <div className="expenses-header">
        <div>
          <h1>Expenses</h1>
          <p className="expense-subtitle">
            Track all business expenses for The Candle Tales
          </p>
        </div>

        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "+ Add Expense"}
        </button>
      </div>

      {showForm && (
        <form className="expense-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="vendor"
            placeholder="Vendor Name"
            value={formData.vendor}
            onChange={handleMainChange}
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleMainChange}
            required
          />

          {formData.items.map((item, index) => (
            <div className="item-row" key={index}>
              <select
                name="category"
                value={item.category}
                onChange={(e) => handleItemChange(index, e)}
                required
              >
                <option value="">Select Category</option>
                <option value="Wax">Wax</option>
                <option value="Wicks">Wicks</option>
                <option value="Packaging">Packaging</option>
                <option value="Labels">Labels</option>
                <option value="Fragrance Oils">Fragrance Oils</option>
                <option value="Marketing">Marketing</option>
                <option value="Shipping">Shipping</option>
                <option value="Equipment">Equipment</option>
                <option value="Utilities">Utilities</option>
              </select>

              <input
                type="number"
                name="amount"
                placeholder="Amount"
                value={item.amount}
                onChange={(e) => handleItemChange(index, e)}
                required
              />

              {formData.items.length > 1 && (
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => removeItem(index)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" className="add-item-btn" onClick={addItem}>
            + Add Item
          </button>

          <button type="submit" className="save-btn">
            Save Expenses
          </button>
        </form>
      )}

      <div className="expense-table-card">
        <table>
          <thead>
            <tr>
              <th>Expense</th>
              <th>Vendor</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-row">
                  No expenses added yet
                </td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.name}</td>
                  <td>{expense.vendor}</td>
                  <td>{expense.category}</td>
                  <td>₹{Number(expense.amount).toLocaleString()}</td>
                  <td>{String(expense.date).slice(0, 10)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Expenses;