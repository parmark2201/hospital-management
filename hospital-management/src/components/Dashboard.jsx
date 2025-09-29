import React from "react";
import "../styles/Table.css";

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <div className="card-grid">
        <div className="card">Total Patients: 120</div>
        <div className="card">Doctors: 15</div>
        <div className="card">Appointments: 45</div>
        <div className="card">Revenue: ₹2,50,000</div>
      </div>
    </div>
  );
}
