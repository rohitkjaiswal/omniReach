// LayoutDashboard.jsx
import React from "react";
import TopNavbar from "../../components/Layout/TopNavbar";
import Sidebar from "../../components/Layout/Sidebar";
import { Outlet } from "react-router-dom";

const LayoutDashboard = () => {
  return (
    <div>
      <TopNavbar />
      <div className="d-flex">
        <Sidebar />
        <main className="p-4 w-100" style={{ background: "#f7f8fb", minHeight: "calc(100vh - 56px)" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default LayoutDashboard;
