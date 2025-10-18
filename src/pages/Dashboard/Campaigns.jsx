// Campaigns.jsx
import React from "react";
import CampaignsAnalytics from "./CampaignsAnalytics";
import BillingAnalytics from "./BillingAnalytics";

const Campaigns = () => {
  return (
    <>
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Campaigns</h3>
        <button className="btn btn-success">+ New Campaign</button>
      </div>

      <div className="card p-3">
        <p className="text-muted">Schedule campaigns to send via WhatsApp / SMS / Email. Campaign logs show delivery status.</p>
      </div>
    </div>
    <CampaignsAnalytics/>
    <BillingAnalytics/>
    </>
  );
};

export default Campaigns;
