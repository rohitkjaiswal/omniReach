import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../firebaseConfig";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

const CampaignsAnalytics = () => {
  const [user] = useAuthState(auth);
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchCampaigns = async () => {
      const snap = await getDocs(collection(db, "users", user.uid, "campaigns"));
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        successRate: ((doc.data().successCount / doc.data().messagesSent) * 100).toFixed(1),
      }));
      setCampaigns(data);
    };
    fetchCampaigns();
  }, [user]);

  return (
    <div className="card p-4 mt-4">
      <h4 className="mb-3 fw-bold">📢 Campaign Performance</h4>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={campaigns}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="successCount" fill="#198754" name="Delivered" />
          <Bar dataKey="failedCount" fill="#dc3545" name="Failed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CampaignsAnalytics;
