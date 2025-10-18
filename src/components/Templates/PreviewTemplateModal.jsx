// src/components/Templates/PreviewTemplateModal.jsx
import React from "react";
import { Modal, Button } from "react-bootstrap";

const PreviewTemplateModal = ({ show, onClose, template }) => {
  if (!template) return null;

  const sampleData = {
    name: "Rohit",
    date: "2025-10-16",
    orderId: "12345",
    company: "BossConnect",
  };

  const renderPreview = (text) => {
    return text.replace(/{(.*?)}/g, (_, key) => sampleData[key] || `{${key}}`);
  };

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>Template Preview</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h5>{template.subject}</h5>
        <div className="border rounded p-3 bg-light">
          {renderPreview(template.content)}
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PreviewTemplateModal;
