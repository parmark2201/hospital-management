import React, { useState } from "react";
import "../styles/Table.css";
import { appointmentsData } from "../data/seedData";

export default function Appointments() {
  const [appointments] = useState(appointmentsData);

  return (
    <div>
      <h2>Appointments</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a, i) => (
            <tr key={i}>
              <td>{a.patient}</td>
              <td>{a.doctor}</td>
              <td>{a.date}</td>
              <td>{a.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
