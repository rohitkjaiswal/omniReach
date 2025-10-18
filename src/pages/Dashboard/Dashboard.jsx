// src/components/Dashboard/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebaseConfig";
import { doc, onSnapshot, collection, query, where } from "firebase/firestore";
import StatCard from "./StatCard";
import ChartSection from "./ChartSection";

const Dashboard = () => {
  const [user] = useAuthState(auth);
  const [stats, setStats] = useState({
    contacts: 0,
    messagesSent: 0,
    successRate: 0,
    failedRate: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    // Primary pattern: read from aggregated stats doc if exists
    const statsRef = doc(db, "users", user.uid, "meta", "stats");
    const unsubscribeStats = onSnapshot(
      statsRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setStats({
            contacts: data.contacts || 0,
            messagesSent: data.messagesSent || 0,
            successRate: data.messagesSent ? ((data.successCount / data.messagesSent) * 100).toFixed(1) : 0,
            failedRate: data.messagesSent ? ((data.failedCount / data.messagesSent) * 100).toFixed(1) : 0,
          });
        } else {
          // fallback: compute lightweight values via small queries (only first load)
          // For MVP: we keep simple default values
          setStats((s) => ({ ...s }));
        }
        setLoading(false);
      },
      (err) => {
        console.error("stats listener error:", err);
        setLoading(false);
      }
    );

    // Also listen to contact count via collection metadata if you prefer:
    const contactsRef = collection(db, "users", user.uid, "contacts");
    const unsubscribeContacts = onSnapshot(contactsRef, (snap) => {
      setStats((prev) => ({ ...prev, contacts: snap.size }));
    });

    return () => {
      unsubscribeStats();
      unsubscribeContacts();
    };
  }, [user]);

  if (!user) return <div className="text-center mt-5">Please login.</div>;
  if (loading) return <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>Loading...</div>;

  return (
    <div className="container py-4">
      <h2 className="mb-4 fw-bold">📈 Analytics Dashboard (Live)</h2>
      <div className="row g-3">
        <div className="col-md-3 col-sm-6">
          <StatCard title="Total Contacts" value={stats.contacts} icon="👥" color="primary" />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard title="Messages Sent" value={stats.messagesSent} icon="📤" color="success" />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard title="Success Rate" value={`${stats.successRate}%`} icon="✅" color="info" />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard title="Failed Rate" value={`${stats.failedRate}%`} icon="❌" color="danger" />
        </div>
      </div>

      <div className="mt-5">
        <ChartSection user={user} />
      </div>
    </div>
  );
};

export default Dashboard;
