import React, { useState } from "react";
import "../styles/Table.css";
import { doctorsData } from "../data/seedData";

export default function Doctors() {
  const [doctors] = useState(doctorsData);

  return (
    <div>
      <h2>Doctors</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Experience</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((d, i) => (
            <tr key={i}>
              <td>{d.name}</td>
              <td>{d.specialization}</td>
              <td>{d.experience} yrs</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
