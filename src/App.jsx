// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* Pages / Components (import path assumes files above) */
import Login from "./components/Auth/Login";             // you already have these
import Register from "./components/Auth/Register";       // you already have these
import ForgotPassword from "./components/Auth/ForgotPassword"; // you already have
import GoogleAuthButton from "./components/Auth/GoogleAuthButton"; // optional

import ProtectedRoute from "./components/Layout/ProtectedRoute";
import LayoutDashboard from "./pages/Dashboard/LayoutDashboard";
import Overview from "./pages/Dashboard/Overview";
import Contacts from "./components/Contacts/Contacts";
import Templates from "./pages/Dashboard/Templates";
import Campaigns from "./pages/Dashboard/Campaigns";
import Dashboard from "./pages/Dashboard/Dashboard";
import TemplateList from "./components/Templates/TemplateList";
import AddEditTemplate from "./components/Templates/AddEditTemplate";
import CampaignsAnalytics from "./pages/Dashboard/CampaignsAnalytics";
import BillingAnalytics from "./pages/Dashboard/BillingAnalytics";
import CampaignList from "./components/Campaigns/CampaignList";
import AddEditCampaign from "./components/Campaigns/AddEditCampaign";
import CampaignStats from "./components/Campaigns/CampaignStats";
import UserProfile from "./pages/UserProfile"
import { ToastContainer } from "react-toastify";

/* Optional simple profile page */
const Profile = () => (
  <div>
    <h3>Profile</h3>
    <UserProfile/>
  </div>
);

/* Minimal NotFound */
const NotFound = () => (
  <div className="container py-5">
    <h3>404 — Not Found</h3>
    <p className="text-muted">The page you are looking for does not exist.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        {/* Public auth routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/overview" element={<Overview/>} />
        {/* <Route path="/admin" element={user?.email === "boss@admin.com" ? <AdminDashboard /> : <Navigate to="/" />} /> */}

        {/* Protected dashboard routes */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <LayoutDashboard />
            </ProtectedRoute>
          }
        >
          {/* Nested routes inside dashboard layout */}
          <Route index element={<Dashboard />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="templates" element={<TemplateList />} />
          <Route path="add-template" element={<AddEditTemplate />} />
          <Route path="edit-template/:id" element={<AddEditTemplate />} />
          <Route path="campaigns" element={<CampaignList />} />
          <Route path="add-campaign" element={<AddEditCampaign />} />
          <Route path="campaign-stats/:id" element={<CampaignStats />} />
          <Route path="profile" element={<Profile />} />
          <Route path="logs" element={<CampaignsAnalytics />} />
          <Route path="billing" element={<BillingAnalytics />} />

          
        </Route>

        {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
