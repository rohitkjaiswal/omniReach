// Templates.jsx
import React from "react";

const Templates = () => {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Templates</h3>
        <button className="btn btn-outline-primary">+ New Template</button>
      </div>

      <div className="card p-3">
        <p className="text-muted">Create message templates to reuse in campaigns. Use placeholders like {`{name}`}</p>
      </div>
    </div>
  );
};

export default Templates;
