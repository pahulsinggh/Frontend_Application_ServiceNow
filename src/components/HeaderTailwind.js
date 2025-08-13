import React from "react";
import "../LayoutTailwind.css"; // Import Tailwind styles

function HeaderTailwind() {
  return (
    <header className="bg-red-700 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">My Application1  (Tailwind)</h1>
      <div>Welcome, User</div>
    </header>
  );
}

export default HeaderTailwind;