import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  async function loadHealth() {
    try {
      const res = await fetch(`${apiUrl}/api/health`);
      const data = await res.json();
      setHealth(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadUsers() {
    try {
      setError("");
      const res = await fetch(`${apiUrl}/api/users`);
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || "Cannot load users");
      }

      setUsers(data.data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function addUser(event) {
    event.preventDefault();

    if (!name.trim()) return;

    try {
      setError("");
      const res = await fetch(`${apiUrl}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || "Cannot add user");
      }

      setName("");
      await loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadHealth();
    loadUsers();
  }, []);

  return (
    <main className="page">
      <section className="card">
        <h1>Frontend + Backend + PostgreSQL</h1>
        <p>React เรียก Node.js API และ Node.js อ่าน/เขียนข้อมูลใน PostgreSQL</p>

        <div className="box">
          <strong>Backend API URL</strong>
          <code>{apiUrl}</code>
        </div>

        <div className="box">
          <strong>Database status</strong>
          <pre>{health ? JSON.stringify(health, null, 2) : "Loading..."}</pre>
        </div>

        <form onSubmit={addUser} className="form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter user name"
          />
          <button type="submit">Add User</button>
        </form>

        {error && <p className="error">{error}</p>}

        <h2>Users from PostgreSQL</h2>

        <ul className="list">
          {users.map((user) => (
            <li key={user.id}>
              <span>#{user.id}</span>
              <strong>{user.name}</strong>
              <small>{new Date(user.created_at).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
