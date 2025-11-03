import React from "react";
import SimpleCarousel from "../pages/SimpleCarousel"; // Adjust the path as needed

import Paris from "../images/paris.jpg";
import bali from "../images/Bali_jungle.webp";
import Cairo from "../images/Egypt_stone.webp";

const destinations = [
  { 
    id: 1, 
    name: "Paris, France", 
    description: "Experience the magic of the city of lights and love.", 
    image: Paris 
  },
  { 
    id: 2, 
    name: "Bali, Indonesia", 
    description: "Discover tropical paradise with stunning beaches.", 
    image: bali 
  },
  { 
    id: 3, 
    name: "Cairo, Egypt", 
    description: "Explore ancient history and vibrant culture.", 
    image: Cairo 
  },
];

const PopularDestinations = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">Popular Destinations</h2>
      {/* Horizontal scrolling container */}
      <div className="flex space-x-6 overflow-x-auto">
        {destinations.map((dest) => (
          <div key={dest.id} className="min-w-[300px] bg-white rounded-lg shadow-lg p-4 flex-shrink-0">
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="text-lg font-semibold mt-2">{dest.name}</h3>
            <p className="text-gray-600 mt-1">{dest.description}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-300">
              Explore
            </button>
          </div>
        ))}
      </div>
      {/* Optionally, include your SimpleCarousel below */}
      <div className="mt-8">
        <SimpleCarousel />
      </div>
    </div>
  );
};

export default PopularDestinations;
