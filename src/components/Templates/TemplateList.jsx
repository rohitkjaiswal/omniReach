// src/components/Templates/TemplateList.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { collection, query, orderBy, onSnapshot, doc, deleteDoc } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../firebaseConfig";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const TemplateList = () => {
  const [user] = useAuthState(auth);
  const [templates, setTemplates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users", user.uid, "templates"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTemplates(arr);
    });
    return () => unsub();
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this template?")) return;
    await deleteDoc(doc(db, "users", user.uid, "templates", id));
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-evenly align-items-center mb-3">
        <h3 className="fw-bold">📜 Templates</h3>
        <Button variant="primary" size="sm"  onClick={() => navigate("/dashboard/add-template")}>+ New</Button>
      </div>

      <div className="row g-3">
        {templates.length === 0 && <p>No templates yet. Create one!</p>}
        {templates.map((t) => (
          <div className="col-md-4" key={t.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="fw-bold">{t.name}</h5>
                <p className="text-muted mb-1">{t.type}</p>
                <p className="small">{t.content.slice(0, 120)}...</p>
                <div className="d-flex justify-content-between mt-3">
                  <Button size="sm" variant="outline-secondary" onClick={() => navigate(`/dashboard/edit-template/${t.id}`)}>Edit</Button>
                  <Button size="sm" variant="outline-danger" onClick={() => handleDelete(t.id)}>Delete</Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateList;
