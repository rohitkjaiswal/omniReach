// src/components/Templates/AddEditTemplate.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../firebaseConfig";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Form } from "react-bootstrap";

const AddEditTemplate = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: "",
    type: "WhatsApp",
    subject: "",
    content: "",
  });

  useEffect(() => {
    const fetchTemplate = async () => {
      if (!id || !user) return;
      const docRef = doc(db, "users", user.uid, "templates", id);
      const snap = await getDoc(docRef);
      if (snap.exists()) setFormData(snap.data());
    };
    fetchTemplate();
  }, [id, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!formData.name || !formData.content) return alert("Name and content are required!");
    const templateRef = id
      ? doc(db, "users", user.uid, "templates", id)
      : doc(db, "users", user.uid, "templates", crypto.randomUUID());
    await setDoc(templateRef, {
      ...formData,
      updatedAt: serverTimestamp(),
      createdAt: formData.createdAt || serverTimestamp(),
      variables: extractVariables(formData.content),
    });
    navigate("/dashboard/templates");
  };

  const extractVariables = (text) => {
    const matches = [...text.matchAll(/{(.*?)}/g)];
    return matches.map((m) => m[1]);
  };

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-3">{isEdit ? "✏️ Edit Template" : "🆕 Create Template"}</h3>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Template Name</Form.Label>
          <Form.Control name="name" value={formData.name} onChange={handleChange} placeholder="Welcome Message" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Type</Form.Label>
          <Form.Select name="type" value={formData.type} onChange={handleChange}>
            <option>WhatsApp</option>
            <option>Email</option>
            <option>SMS</option>
          </Form.Select>
        </Form.Group>

        {formData.type === "Email" && (
          <Form.Group className="mb-3">
            <Form.Label>Subject</Form.Label>
            <Form.Control name="subject" value={formData.subject} onChange={handleChange} />
          </Form.Group>
        )}

        <Form.Group className="mb-3">
          <Form.Label>Content</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Hi {name}, your order #{orderId} is confirmed."
          />
          <Form.Text>Use placeholders with curly braces like {'{name}'}, {'{date}'}</Form.Text>
        </Form.Group>

        <Button variant="success" onClick={handleSave}>
          {isEdit ? "Update" : "Save"}
        </Button>{" "}
        <Button variant="secondary" onClick={() => navigate("/dashboard/templates")}>Cancel</Button>
      </Form>
    </div>
  );
};

export default AddEditTemplate;
