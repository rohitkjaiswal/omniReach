// src/components/Contacts/Contacts.jsx
import React, { useEffect, useState, useMemo } from "react";
import { Modal, Button, Table, Form, Badge } from "react-bootstrap";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebaseConfig";
import {
  collection,
  addDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import ContactForm from "./ContactForm";
import { toast } from "react-toastify";

const Contacts = () => {
  const [user, loadingAuth] = useAuthState(auth);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("");

  // 🔥 Bulk features
  const [selected, setSelected] = useState([]);
  const allSelected = selected.length === contacts.length && contacts.length > 0;

  // Firestore listener
  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const colRef = collection(db, "users", user.uid, "contacts");
    const q = query(colRef, orderBy("name"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const arr = [];
        snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));
        setContacts(arr);
        setLoading(false);
        setSelected([]); // reset selections
      },
      (err) => {
        console.error("contacts snapshot error:", err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [user]);

  // Modal control
  const openAdd = () => {
    setEditing(null);
    setShowModal(true);
  };
  const openEdit = (contact) => {
    setEditing(contact);
    setShowModal(true);
  };
  const handleCancel = () => {
    setEditing(null);
    setShowModal(false);
  };

  const handleSave = async (payload) => {
    if (!user) return alert("Not authenticated");
    try {
      if (editing) {
        const docRef = doc(db, "users", user.uid, "contacts", editing.id);
        await updateDoc(docRef, { ...payload, updatedAt: serverTimestamp() });
      } else {
        const colRef = collection(db, "users", user.uid, "contacts");
        await addDoc(colRef, { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
      }
      setShowModal(false);
      setEditing(null);
    } catch (err) {
      console.error(err);
      alert("Failed to save contact: " + err.message);
    }
  };

  const handleDelete = async (c) => {
    if (!confirm(`Delete contact ${c.name}?`)) return;
    await deleteDoc(doc(db, "users", user.uid, "contacts", c.id));
  };

  // 🔥 Bulk Delete
  const handleBulkDelete = async () => {
    if (selected.length === 0) return;
    if (!confirm(`Delete ${selected.length} selected contacts?`)) return;
    for (const id of selected) {
      await deleteDoc(doc(db, "users", user.uid, "contacts", id));
    }
    setSelected([]);
  };

  // 🔥 Bulk Add Tag
  const handleBulkAddTag = async () => {
    if (selected.length === 0) return alert("Select contacts first");
    const newTag = prompt("Enter tag to add to selected contacts:");
    if (!newTag) return;
    for (const id of selected) {
      const ref = doc(db, "users", user.uid, "contacts", id);
      const contact = contacts.find((c) => c.id === id);
      const updatedTags = Array.from(new Set([...(contact.tags || []), newTag]));
      await updateDoc(ref, { tags: updatedTags, updatedAt: serverTimestamp() });
    }
    toast.success(`Tag '${newTag}' added to ${selected.length} contacts`);
    setSelected([]);
  };

  // 🔥 Bulk Export CSV
  const handleBulkExport = () => {
    if (selected.length === 0) return alert("Select contacts first");
    const rows = contacts
      .filter((c) => selected.includes(c.id))
      .map((c) => ({
        name: c.name,
        phone: c.phone,
        email: c.email || "",
        tags: (c.tags || []).join(";"),
      }));
    const csv = [
      ["name", "phone", "email", "tags"],
      ...rows.map((r) => [r.name, r.phone, r.email, r.tags]),
    ]
      .map((r) => r.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  // 🔥 Select logic
  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (allSelected) setSelected([]);
    else setSelected(contacts.map((c) => c.id));
  };

  const filtered = useMemo(() => {
    return contacts.filter((c) => {
      const q = search.toLowerCase().trim();
      if (q && !(`${c.name}`.toLowerCase().includes(q) || `${c.phone}`.includes(q))) return false;
      if (tagFilter && !(c.tags || []).includes(tagFilter)) return false;
      return true;
    });
  }, [contacts, search, tagFilter]);

  const allTags = useMemo(() => {
    const s = new Set();
    contacts.forEach((c) => (c.tags || []).forEach((t) => s.add(t)));
    return Array.from(s);
  }, [contacts]);

  if (loadingAuth || loading)
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        Loading contacts...
      </div>
    );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Contacts</h3>
        <div className="d-flex gap-2">
          <input
            className="form-control"
            style={{ width: 200 }}
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Form.Select style={{ width: 150 }} value={tagFilter} onChange={(e) => setTagFilter(e.target.value)}>
            <option value="">All tags</option>
            {allTags.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Form.Select>
          <Button variant="primary" onClick={openAdd}>
            + Add
          </Button>
        </div>
      </div>

      {/* 🔥 Bulk toolbar */}
      {selected.length > 0 && (
        <div className="alert alert-light d-flex justify-content-between align-items-center border rounded mb-3">
          <span>
            {selected.length} selected
          </span>
          <div className="d-flex gap-2">
            <Button variant="outline-success" size="sm" onClick={handleBulkAddTag}>
              Add Tag
            </Button>
            <Button variant="outline-info" size="sm" onClick={handleBulkExport}>
              Export CSV
            </Button>
            <Button variant="outline-danger" size="sm" onClick={handleBulkDelete}>
              Delete
            </Button>
          </div>
        </div>
      )}

      <div className="card p-3">
        {filtered.length === 0 ? (
          <p className="text-muted">No contacts found.</p>
        ) : (
          <Table hover responsive>
            <thead>
              <tr>
                <th>
                  <input type="checkbox" checked={allSelected} onChange={toggleSelectAll} />
                </th>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Tags</th>
                <th style={{ width: 130 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(c.id)}
                      onChange={() => toggleSelect(c.id)}
                    />
                  </td>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>{c.email || "—"}</td>
                  <td>
                    {(c.tags || []).map((t, i) => (
                      <Badge bg="secondary" key={i} className="me-1">
                        {t}
                      </Badge>
                    ))}
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => openEdit(c)}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={handleCancel} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? "Edit Contact" : "Add Contact"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ContactForm initial={editing || {}} onCancel={handleCancel} onSave={handleSave} />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Contacts;
