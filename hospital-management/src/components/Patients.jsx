import React, { useState } from "react";
import "../styles/Table.css";
import { patientsData } from "../data/seedData";

export default function Patients() {
  const [patients, setPatients] = useState(patientsData);

  return (
    <div>
      <h2>Patients</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Disease</th>
            <th>Admit Date</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.disease}</td>
              <td>{p.admitDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
