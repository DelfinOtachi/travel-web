import React from "react";

// Search and Filter Section
export const SearchFilterSection = () => {
  return (
    <section className="p-6 bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Search & Filter</h2>
      <div className="flex gap-4">
        <input type="text" placeholder="Search destination" className="border p-2 rounded w-full" />
        <select className="border p-2 rounded">
          <option value="">Filter by type</option>
          <option value="adventure">Adventure</option>
          <option value="romantic">Romantic</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
      </div>
    </section>
  );
};