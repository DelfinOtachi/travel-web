// DealsPage.jsx
import React from "react";

const deals = [
  {
    id: 1,
    title: "Spring Flight Sale",
    description: "Up to 25% off all European flights",
    validUntil: "April 30, 2025",
    image: "/images/flight-deal.jpg"
  },
  {
    id: 2,
    title: "Hotel Flash Deal",
    description: "Book 3 nights and get 1 free in select destinations",
    validUntil: "May 15, 2025",
    image: "/images/hotel-deal.jpg"
  }
];

const DealsPage = () => {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-green-600 mb-6">Latest Deals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {deals.map((deal) => (
          <div key={deal.id} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img src={deal.image} alt={deal.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">{deal.title}</h3>
              <p className="text-gray-600 mt-1">{deal.description}</p>
              <p className="text-sm text-gray-500 mt-2">Valid until: {deal.validUntil}</p>
              <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                Grab Deal
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DealsPage;