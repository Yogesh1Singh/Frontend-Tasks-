import React from "react";

export default function UserCard({ name, email }) {
  return (
    <div className="border p-4 rounded shadow-md max-w-sm mx-auto mt-6">
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="text-gray-600">{email}</p>
    </div>
  );
}
