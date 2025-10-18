// Overview.jsx
import React from "react";

const Overview = () => {
  return (
    <div>
      <h3>Overview</h3>
      <p className="text-muted">Snapshot of your campaigns, sent counts and quick actions.</p>

      <div className="row">
        <div className="col-md-4">
          <div className="card p-3 mb-3">
            <h5>Total Messages Sent</h5>
            <h2>0</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 mb-3">
            <h5>Active Campaigns</h5>
            <h2>0</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 mb-3">
            <h5>Contacts</h5>
            <h2>0</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
