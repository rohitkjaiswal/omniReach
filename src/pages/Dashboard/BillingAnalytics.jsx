// src/components/Dashboard/BillingAnalytics.jsx
import React, { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db,auth } from "../../firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

const BillingAnalytics = () => {
  const [user] = useAuthState(auth);
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!user) return;
    const billRef = collection(db, "users", user.uid, "billing");
    const q = query(billRef, orderBy("month"));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setData(arr);
    }, (err) => console.error("billing listener err:", err));
    return () => unsub();
  }, [user]);

  if (!data || data.length === 0) return <div className="card p-4">No billing data yet.</div>;

  return (
    <div className="card p-4 mt-4">
      <h4 className="mb-3 fw-bold">💰 Revenue & Usage Metrics (Live)</h4>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="messagesUsed" stroke="#007bff" name="Messages Sent" />
          <Line type="monotone" dataKey="cost" stroke="#28a745" name="Cost" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BillingAnalytics;
