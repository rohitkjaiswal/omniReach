import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { auth } from "../../firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";
import { Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CampaignList = () => {
  const [user] = useAuthState(auth);
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users", user.uid, "campaigns"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setCampaigns(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;
    await deleteDoc(doc(db, "users", user.uid, "campaigns", id));
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">🎯 Campaigns</h3>
        <Button variant="primary" onClick={() => navigate("/dashboard/add-campaign")}>+ New Campaign</Button>
      </div>

      <div className="row g-3">
        {campaigns.length === 0 && <p>No campaigns yet. Create one!</p>}
        {campaigns.map((c) => (
          <div className="col-md-4" key={c.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="fw-bold">{c.name}</h5>
                <p className="text-muted mb-2">{c.channel}</p>
                <p className="small mb-2">
                  Template: <strong>{c.templateName || "N/A"}</strong><br />
                  Recipients: {c.recipients?.length || 0}
                </p>
                <Badge bg={
                  c.status === "Completed" ? "success" :
                  c.status === "Pending" ? "secondary" : "warning"
                }>
                  {c.status}
                </Badge>
                <div className="d-flex justify-content-between mt-3">
                  <Button
                    size="sm"
                    variant="outline-secondary"
                    onClick={() => navigate(`/dashboard/campaign-stats/${c.id}`)}
                  >
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(c.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampaignList;
