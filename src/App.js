
// import React, { useState } from "react";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import Hero from "./components/Hero";
// import NestedCheckbox from "./components/NestedCheckbox";

// function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="app">
//       <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
//       <div className="main-layout">
//         <Sidebar open={sidebarOpen} />
//         <div className="content">
//           <Hero />
//           <NestedCheckbox />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import NestedCheckbox from "./components/NestedCheckbox";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Datavinci</div>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li>Dashboard</li>
          <li>Reports</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <ul className="mobile-menu">
          <li>Dashboard</li>
          <li>Reports</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      )}

      <header className="hero">
        <h1>Welcome to Datavinci Assignment</h1>
        <p>
          This is a responsive layout with Navbar, Sidebar, Hero section and a
          Nested Checkbox component.
        </p>
        
      </header>
      <div className="content">
          
          <NestedCheckbox />
      </div>

      
  </div>)}



export default App;

