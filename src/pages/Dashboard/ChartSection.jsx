// src/components/Dashboard/ChartSection.jsx
import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, Legend } from "recharts";

const ChartSection = ({ user }) => {
  const [data, setData] = useState([]); // array of { date, success, failed }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    // Best practice: have a 'messages_by_date' subcollection or aggregated doc
    // We'll listen to a collection "analytics/dailyMessages/{dateDoc}/" or fallback to messages collection
    // 1) Try aggregated daily stats collection
    const dailyRef = collection(db, "users", user.uid, "analytics", "dailyMessages", "days"); // path convention; adjust if different
    const q = query(dailyRef, orderBy("date"));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const arr = [];
        snap.forEach((d) => {
          const doc = d.data();
          arr.push({ date: doc.date, success: doc.success || 0, failed: doc.failed || 0 });
        });
        setData(arr);
        setLoading(false);
      },
      async (err) => {
        console.warn("daily messages listener failed; falling back to messages collection", err);
        // fallback: listen to raw messages collection (not recommended long-term)
        const fallbackRef = collection(db, "users", user.uid, "messages");
        const fallbackQ = query(fallbackRef, orderBy("createdAt"));
        const unsubscribeFallback = onSnapshot(fallbackQ, (snap) => {
          const byDate = {};
          snap.forEach((d) => {
            const m = d.data();
            const date = m.createdAt?.toDate?.().toISOString().slice(0, 10) || "unknown";
            byDate[date] = byDate[date] || { date, success: 0, failed: 0 };
            if (m.status === "success") byDate[date].success++;
            else byDate[date].failed++;
          });
          setData(Object.values(byDate));
          setLoading(false);
        });
        // ensure fallback unsub on cleanup
        return () => unsubscribeFallback();
      }
    );

    return () => unsubscribe();
  }, [user]);

  if (loading) return <div>Loading charts...</div>;
  if (data.length === 0) return <div className="card p-4">No message data yet.</div>;

  return (
    <div className="card p-4">
      <h5 className="mb-3">Message Trends (Live)</h5>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="success" name="Success" fill="#28a745" />
          <Bar dataKey="failed" name="Failed" fill="#dc3545" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4">
        <h5 className="mb-3">Success vs Failure</h5>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="success" stroke="#198754" />
            <Line type="monotone" dataKey="failed" stroke="#dc3545" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartSection;
