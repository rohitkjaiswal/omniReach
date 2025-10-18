import React, { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { auth } from "../../firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import { collection, getDocs, setDoc, doc, serverTimestamp } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Form } from "react-bootstrap";

const AddEditCampaign = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const { id } = useParams();
  const [templates, setTemplates] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    templateId: "",
    channel: "WhatsApp",
    recipients: [],
    scheduledAt: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
const [selectedTag, setSelectedTag] = useState("");
const [allTags, setAllTags] = useState([]);
const [filteredContacts, setFilteredContacts] = useState([]);

useEffect(() => {
  // Extract all unique tags
  const tags = new Set();
  contacts.forEach((c) => c.tags?.forEach((t) => tags.add(t)));
  setAllTags([...tags]);
}, [contacts]);

useEffect(() => {
  let filtered = contacts;

  if (selectedTag)
    filtered = filtered.filter((c) => c.tags?.includes(selectedTag));

  if (searchTerm)
    filtered = filtered.filter((c) =>
      c.name.toLowerCase().includes(searchTerm) ||
      c.email?.toLowerCase().includes(searchTerm) ||
      c.phone?.toLowerCase().includes(searchTerm)
    );

  setFilteredContacts(filtered);
}, [contacts, searchTerm, selectedTag]);

const handleSelectAll = () => {
  const ids = filteredContacts.map((c) => c.id);
  setFormData((prev) => ({ ...prev, recipients: ids }));
};

const handleDeselectAll = () => {
  setFormData((prev) => ({ ...prev, recipients: [] }));
};


  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      const tempSnap = await getDocs(collection(db, "users", user.uid, "templates"));
      const contSnap = await getDocs(collection(db, "users", user.uid, "contacts"));
      setTemplates(tempSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setContacts(contSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };
    fetchData();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!formData.name || !formData.templateId || formData.recipients.length === 0)
      return alert("Fill all fields before saving!");
    const idToUse = id || crypto.randomUUID();
    await setDoc(doc(db, "users", user.uid, "campaigns", idToUse), {
      ...formData,
      createdAt: serverTimestamp(),
      status: "Pending",
      totalSent: 0,
      totalFailed: 0,
    });
    navigate("/dashboard/campaigns");
  };

  const toggleRecipient = (cid) => {
    setFormData((prev) => ({
      ...prev,
      recipients: prev.recipients.includes(cid)
        ? prev.recipients.filter((r) => r !== cid)
        : [...prev.recipients, cid],
    }));
  };

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-3">🆕 Create Campaign</h3>

      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Campaign Name</Form.Label>
          <Form.Control name="name" value={formData.name} onChange={handleChange} placeholder="Diwali Offer 2025" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Channel</Form.Label>
          <Form.Select name="channel" value={formData.channel} onChange={handleChange}>
            <option>WhatsApp</option>
            <option>Email</option>
            <option>SMS</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Template</Form.Label>
          <Form.Select name="templateId" value={formData.templateId} onChange={handleChange}>
            <option value="">Select Template</option>
            {templates.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
  <Form.Label>Recipients</Form.Label>
  
  {/* 🔍 Search Input */}
  <div className="d-flex gap-2 mb-2">
    <Form.Control
      type="text"
      placeholder="Search by name, email, or phone"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
    />
    <Form.Select
      value={selectedTag}
      onChange={(e) => setSelectedTag(e.target.value)}
    >
      <option value="">All Tags</option>
      {allTags.map((tag) => (
        <option key={tag} value={tag}>{tag}</option>
      ))}
    </Form.Select>
  </div>

  {/* 🧠 Filter Logic */}
  <div className="border rounded p-2" style={{ maxHeight: "250px", overflowY: "auto" }}>
    {filteredContacts.length === 0 && <p className="text-muted">No contacts match your filter.</p>}
    
    <div className="d-flex justify-content-between mb-2">
      <Button size="sm" variant="outline-success" onClick={handleSelectAll}>Select All</Button>
      <Button size="sm" variant="outline-danger" onClick={handleDeselectAll}>Deselect All</Button>
    </div>

    {filteredContacts.map((c) => (
      <Form.Check
        key={c.id}
        type="checkbox"
        label={`${c.name} (${c.phone})`}
        checked={formData.recipients.includes(c.id)}
        onChange={() => toggleRecipient(c.id)}
      />
    ))}
  </div>
</Form.Group>


        <Form.Group className="mb-3">
          <Form.Label>Schedule Send Time</Form.Label>
          <Form.Control
            type="datetime-local"
            name="scheduledAt"
            value={formData.scheduledAt}
            onChange={handleChange}
          />
        </Form.Group>

        <Button variant="success" onClick={handleSave}>Save Campaign</Button>{" "}
        <Button variant="secondary" onClick={() => navigate("/dashboard/campaigns")}>Cancel</Button>
      </Form>
    </div>
  );
};

export default AddEditCampaign;
