import React from "react";
import "../styles/Layout.css";

export default function Sidebar({ setActivePage, activePage }) {
  const menus = ["Dashboard", "Patients", "Doctors", "Appointments", "Billing", "Reports"];

  return (
    <aside className="sidebar">
      <ul>
        {menus.map((menu) => (
          <li
            key={menu}
            className={activePage === menu ? "active" : ""}
            onClick={() => setActivePage(menu)}
          >
            {menu}
          </li>
        ))}
      </ul>
    </aside>
  );
}
