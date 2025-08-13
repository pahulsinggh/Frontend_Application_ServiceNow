import React from "react";
import LillyLogo from "../assets/LillyLogo.png";
import "../LayoutTailwind.css";

function SidebarTailwind() {
  return (
    <aside className="bg-gray-100 w-60 min-h-screen p-4">
      <div className="flex justify-center mb-6">
        <img src={LillyLogo} alt="Lilly Logo" className="max-w-[120px]" />
      </div>
      <ul className="space-y-4">
        <li><a href="/" className="text-gray-700 hover:text-red-700">Dashboard</a></li>
        <li><a href="/profile" className="text-gray-700 hover:text-red-700">Profile</a></li>
        <li><a href="/settings" className="text-gray-700 hover:text-red-700">Settings</a></li>
      </ul>
    </aside>
  );
}

export default SidebarTailwind;