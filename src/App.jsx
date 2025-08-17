import React from "react";
import Navbar from "./components/Navbar";
import SignUp from "./components/SignUp";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <SignUp />
      <UserCard name="John Doe" email="john@example.com" />
    </div>
  );
}

export default App;
