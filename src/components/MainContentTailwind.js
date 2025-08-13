import React from "react";
import "../LayoutTailwind.css";

function MainContentTailwind() {
  return (
    <main className="flex-1 p-6 bg-white shadow-inner">
      <h2 className="text-xl font-semibold mb-4">Welcome to the Tailwind Content Area</h2>
      <p className="text-gray-600">This is styled using Tailwind CSS.</p>
    </main>
  );
}

export default MainContentTailwind;