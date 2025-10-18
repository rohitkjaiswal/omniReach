// Sidebar.jsx
import React from "react";
import { Nav } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column p-3 bg-white" style={{ minHeight: "100vh", borderRight: "1px solid #eaeaea", width: 240 }}>
      <div className="mb-3">
        <h5 className="mb-0">OmniReach</h5>
        <small className="text-muted">Messaging SaaS</small>
      </div>

      <Nav className="flex-column">
        <Nav.Link onClick={() => navigate("/dashboard")}>Overview</Nav.Link>
        <Nav.Link onClick={() => navigate("/dashboard/contacts")}>Contacts</Nav.Link>
        <Nav.Link onClick={() => navigate("/dashboard/templates")}>Templates</Nav.Link>
        <Nav.Link onClick={() => navigate("/dashboard/campaigns")}>Campaigns</Nav.Link>
        <Nav.Link onClick={() => navigate("/dashboard/logs")}>Logs</Nav.Link>
        <Nav.Link onClick={() => navigate("/dashboard/billing")}>Billing</Nav.Link>
      </Nav>

      <div className="mt-auto pt-3">
        <small className="text-muted">Plan: Free</small>
      </div>
    </div>
  );
};

export default Sidebar;
