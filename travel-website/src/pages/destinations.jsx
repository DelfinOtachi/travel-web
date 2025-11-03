import React from "react";
import { useNavigate } from "react-router-dom";

const countries = [
  { id: 1, name: "France", image: "/images/france.jpg", destinations: 5 },
  { id: 2, name: "Indonesia", image: "/images/indonesia.jpg", destinations: 7 },
  { id: 3, name: "Egypt", image: "/images/egypt.jpg", destinations: 4 },
];

const DestinationsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-center mb-6">Explore Destinations</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {countries.map((country) => (
          <div key={country.id} className="relative rounded-lg overflow-hidden shadow-lg">
            <img src={country.image} alt={country.name} className="w-full h-60 object-cover" />
            
            {/* Country Name */}
            <div className="absolute top-0 left-0 w-full bg-black bg-opacity-50 text-white p-3 text-lg font-semibold">
              {country.name}
            </div>
            
            {/* Bottom Overlay */}
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-white flex justify-between p-3">
              <span>{country.destinations} Destinations</span>
              <button 
                onClick={() => navigate(`/destinations/${country.id}`)}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
              >
                See More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationsPage;
