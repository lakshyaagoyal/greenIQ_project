import React from "react";

function Material() {
  return (
    <div className="base-container py-[5vh]">
      <h2 className="text-3xl font-merri mb-6">Your Study Materials</h2>
      <p className="text-gray-500 mb-6">Access all your study materials organized by subject.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border rounded-lg p-6 bg-white shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Subject Materials</h3>
          <p className="text-gray-600 text-sm">Browse materials organized by your enrolled subjects.</p>
        </div>
        <div className="border rounded-lg p-6 bg-white shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Practice Problems</h3>
          <p className="text-gray-600 text-sm">Access practice problems and solutions for better learning.</p>
        </div>
        <div className="border rounded-lg p-6 bg-white shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Reference Books</h3>
          <p className="text-gray-600 text-sm">Find recommended reference books and external resources.</p>
        </div>
      </div>
    </div>
  );
}

export default Material;
