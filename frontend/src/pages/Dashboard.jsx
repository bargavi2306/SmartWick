import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState({
    totalRevenue: 0,
    totalExpenses: 0,
    profit: 0,
    totalProducts: 0,
    totalSales: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setData(res.data);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    }
  };

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <p className="dashboard-subtitle">The Candle Tales business overview</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <p>₹{data.totalRevenue}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Expenses</h3>
          <p>₹{data.totalExpenses}</p>
        </div>

        <div className="dashboard-card">
          <h3>Profit / Loss</h3>
          <p className={data.profit >= 0 ? "profit" : "loss"}>
            ₹{data.profit}
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Total Products</h3>
          <p>{data.totalProducts}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Sales</h3>
          <p>{data.totalSales}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;