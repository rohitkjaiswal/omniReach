// src/components/Contacts/ContactForm.jsx
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

const ContactForm = ({ initial = {}, onCancel, onSave }) => {
  const [name, setName] = useState(initial.name || "");
  const [phone, setPhone] = useState(initial.phone || "");
  const [email, setEmail] = useState(initial.email || "");
  const [tags, setTags] = useState((initial.tags && initial.tags.join(",")) || "");

  useEffect(() => {
    setName(initial.name || "");
    setPhone(initial.phone || "");
    setEmail(initial.email || "");
    setTags((initial.tags && initial.tags.join(",")) || "");
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!name || !phone) return toast.error("Name and phone are required", {
        position: 'top-right',
        autoClose: 5000,
        theme: 'colored'
      });
    const doc = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || null,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      updatedAt: new Date(),
    };
    onSave(doc);
    toast.success("Contact saved successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
      </div>

      <div className="mb-2">
        <label className="form-label">Phone</label>
        <input className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91xxxxxxxxxx" />
      </div>

      <div className="mb-2">
        <label className="form-label">Email (optional)</label>
        <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
      </div>

      <div className="mb-2">
        <label className="form-label">Tags (comma separated)</label>
        <input className="form-control" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="student, vip" />
      </div>

      <div className="d-flex gap-2 justify-content-end">
        <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">Save</button>
      </div>
    </form>
  );
};

export default ContactForm;
