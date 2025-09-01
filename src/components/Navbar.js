import React from "react";

function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <h1 className="logo">Datavinci</h1>
      <button className="menu-btn" onClick={toggleSidebar}>
        ☰
      </button>
    </nav>
  );
}

export default Navbar;
