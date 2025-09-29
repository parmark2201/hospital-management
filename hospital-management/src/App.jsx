import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Patients from "./components/Patients";
import Doctors from "./components/Doctors";
import Appointments from "./components/Appointments";
import Billing from "./components/Billing";
import Reports from "./components/Reports";
import "./styles/Layout.css";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;
      case "Patients":
        return <Patients />;
      case "Doctors":
        return <Doctors />;
      case "Appointments":
        return <Appointments />;
      case "Billing":
        return <Billing />;
      case "Reports":
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar setActivePage={setActivePage} activePage={activePage} />
        <div className="page-content">{renderPage()}</div>
      </div>
    </div>
  );
}


