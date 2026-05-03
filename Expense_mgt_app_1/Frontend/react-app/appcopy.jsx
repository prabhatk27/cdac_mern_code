import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css"; // optional styling

function App() {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    expense_date: "",
  });
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5500";

  // ✅ Fetch all expenses from backend
  const fetchExpenses = async () => {
    try {
      const res = await axios.get(`${API_URL}/getexp`);
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching data:", err.message);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // ✅ Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Add or Update Expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/updateexp/${editId}`, formData);
        alert("Expense updated successfully!");
        setEditId(null);
      } else {
        await axios.post(`${API_URL}/exp`, formData);
        alert("Expense added successfully!");
      }

      setFormData({ amount: "", category: "", description: "", expense_date: "" });
      fetchExpenses();
    } catch (err) {
      console.error("Error submitting data:", err.message);
    }
  };

  // ✅ Edit Expense
  const handleEdit = (exp) => {
    setFormData({
      amount: exp.amount,
      category: exp.category,
      description: exp.description,
      expense_date: exp.expense_date.split("T")[0], // format date
    });
    setEditId(exp.id);
  };

  // ✅ Delete Expense
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        await axios.delete(`${API_URL}/expdelete/${id}`);
        alert("Expense deleted!");
        fetchExpenses();
      } catch (err) {
        console.error("Error deleting data:", err.message);
      }
    }
  };

  return (
    <div className="container">
      <h1>💰 Expense Management App</h1>

      {/* Expense Form */}
      <form onSubmit={handleSubmit} className="expense-form">
        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Enter category"
          value={formData.category}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Enter description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="expense_date"
          value={formData.expense_date}
          onChange={handleChange}
          required
        />

        <button type="submit">{editId ? "Update Expense" : "Add Expense"}</button>
      </form>

      {/* Expense List */}
      <h2>📋 All Expenses</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Description</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan="6">No expenses found.</td>
            </tr>
          ) : (
            expenses.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.id}</td>
                <td>{exp.amount}</td>
                <td>{exp.category}</td>
                <td>{exp.description}</td>
                <td>{new Date(exp.expense_date).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => handleEdit(exp)}>Edit</button>
                  <button onClick={() => handleDelete(exp.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
