import React from "react";
import LillyLogo from "../assets/LillyLogo.png";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={LillyLogo} alt="Lilly Logo" />
      </div>
      <ul className="nav-links">
        <li><a href="/">Dashboard</a></li>
        <li><a href="/profile">Profile</a></li>
        <li><a href="/settings">Settings</a></li>
      </ul>
    </aside>
  );
}

export default Sidebar;