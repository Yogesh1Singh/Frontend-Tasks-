import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="font-bold text-xl">MyApp</div>
      <ul className="flex space-x-4">
        <li><a href="#" className="hover:text-gray-200">Home</a></li>
        <li><a href="#" className="hover:text-gray-200">About</a></li>
        <li><a href="#" className="hover:text-gray-200">Contact</a></li>
      </ul>
    </nav>
  );
}
