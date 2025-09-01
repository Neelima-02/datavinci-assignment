import React from "react";

function Sidebar({ open }) {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <ul>
        <li>Dashboard</li>
        <li>Reports</li>
        <li>Analytics</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
