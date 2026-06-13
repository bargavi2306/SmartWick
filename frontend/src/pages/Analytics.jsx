import { useEffect, useState } from "react";
import api from "../services/api";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import "../styles/Analytics.css";

const COLORS = ["#6b4226", "#8b6f5a", "#a67c52", "#c9a27e", "#d8b892"];

const Analytics = () => {
  const [data, setData] = useState({
    monthlySales: [],
    revenueExpense: [],
    expenseCategories: [],
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("/analytics");
      setData({
  monthlySales: res.data.monthlySales.map((item) => ({
    ...item,
    revenue: Number(item.revenue),
  })),

  revenueExpense: res.data.revenueExpense.map((item) => ({
    ...item,
    value: Number(item.value),
  })),

  expenseCategories: res.data.expenseCategories.map((item) => ({
    ...item,
    total: Number(item.total),
  })),
});
    } catch (error) {
      console.error("Analytics fetch error:", error);
    }
  };

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1>Analytics</h1>
        <p>Visual reports for The Candle Tales</p>
      </div>

      <div className="analytics-chart-grid">
        <div className="chart-card">
          <h2>Monthly Sales Trend</h2>

          {data.monthlySales.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data.monthlySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6b4226"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name="Revenue"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty-chart-text">No sales data available</p>
          )}
        </div>

        <div className="chart-card">
          <h2>Revenue vs Expenses</h2>

          {data.revenueExpense.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={data.revenueExpense}
                margin={{
                  top: 10,
                  right: 120,
                  left: 120,
                  bottom: 10,
                }}
                barCategoryGap="70%"
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#8b6f5a"
                  radius={[10, 10, 0, 0]}
                  barSize={25}
                  name="Amount"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty-chart-text">No revenue or expense data</p>
          )}
        </div>

        <div className="chart-card wide-chart">
          <h2>Expense Category Breakdown</h2>

          {data.expenseCategories.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
  data={data.expenseCategories}
  dataKey="total"
  nameKey="category"
  cx="50%"
  cy="45%"
  outerRadius={110}
  fill="#6b4226"
  label
>
                  {data.expenseCategories.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty-chart-text">No expense category data</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;