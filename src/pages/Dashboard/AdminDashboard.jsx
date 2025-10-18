// src/components/Dashboard/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const usersRef = collection(db, "users");
    const unsub = onSnapshot(usersRef, (snap) => {
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setUsers(arr);
    }, (err) => console.error("admin users listener err:", err));

    return () => unsub();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">👑 Admin Console (Live)</h2>
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card p-3 bg-primary text-white shadow-sm">
            <h5>Total Users</h5>
            <h3>{users.length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 bg-success text-white shadow-sm">
            <h5>Active Plans (Pro)</h5>
            <h3>{users.filter((u) => u.plan === "Pro").length}</h3>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <h5 className="fw-bold mb-3">User Message Distribution</h5>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={users}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="email" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="totalMessages" fill="#007bff" name="Messages Sent" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;
