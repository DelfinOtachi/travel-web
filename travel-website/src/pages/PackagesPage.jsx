// PackagesPage.jsx
import React from "react";
import { Link } from "react-router-dom";

const packages = [
  {
    id: 1,
    name: "Romantic Paris Getaway",
    description: "5 nights in Paris with flights and hotel included",
    price: "$1,299",
    includes: ["Round-trip flights", "4-star hotel", "City tour"],
    image: "/images/paris-package.jpg"
  },
  {
    id: 2,
    name: "Bali Adventure",
    description: "7-day island retreat with beachside resort and flights",
    price: "$1,499",
    includes: ["Flight", "Resort stay", "Surf lessons"],
    image: "/images/bali-package.jpg"
  }
];

const PackagesPage = () => {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Travel Packages</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div key={pkg.id} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800">{pkg.name}</h3>
              <p className="text-gray-600 mt-1">{pkg.description}</p>
              <ul className="text-sm text-gray-500 list-disc ml-5 mt-2">
                {pkg.includes.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
              <div className="flex justify-between items-center mt-4">
                <span className="text-blue-600 font-bold">{pkg.price}</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackagesPage;




