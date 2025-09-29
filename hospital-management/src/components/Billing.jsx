import React, { useState } from "react";
import "../styles/Table.css";
import { billingData } from "../data/seedData";

export default function Billing() {
  const [bills] = useState(billingData);

  return (
    <div>
      <h2>Billing</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Service</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((b, i) => (
            <tr key={i}>
              <td>{b.patient}</td>
              <td>{b.service}</td>
              <td>₹{b.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
