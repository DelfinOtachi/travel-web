import React from "react";
import { Link } from "react-router-dom";

const holidayTypes = [
  {
    type: "Beach Holidays",
    image: "/images/beach.jpg",
    description: "Relax on sunny shores in the world's top beach destinations.",
    countries: ["Maldives", "Thailand", "Greece", "Bahamas"],
  },
  {
    type: "Adventure Holidays",
    image: "/images/adventure.jpg",
    description: "For the thrill-seekers. Hike, climb, and explore wild terrain.",
    countries: ["Nepal", "Peru", "South Africa", "New Zealand"],
  },
  {
    type: "Cultural Holidays",
    image: "/images/cultural.jpg",
    description: "Immerse yourself in art, history, and unique traditions.",
    countries: ["Italy", "India", "Japan", "Egypt"],
  },
];

const HolidayTypes = () => {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Types of Holidays</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {holidayTypes.map((holiday, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="relative">
              <img
                src={holiday.image}
                alt={holiday.type}
                className="w-full h-56 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white px-4 py-2">
                <h3 className="text-xl font-semibold">{holiday.type}</h3>
              </div>
            </div>
            <div className="p-4">
              <p className="text-gray-600 mb-2">{holiday.description}</p>
              <p className="text-sm font-medium text-blue-600 mb-2">Popular Countries:</p>
              <ul className="text-gray-700 text-sm list-disc list-inside mb-4">
                {holiday.countries.map((country, i) => (
                  <li key={i}>{country}</li>
                ))}
              </ul>
              <Link to={`/holidays/${holiday.type.toLowerCase().replace(/\s+/g, "-")}`}>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  See More
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HolidayTypes;
