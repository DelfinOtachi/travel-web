import React, { useEffect, useState } from "react";
import axios from "axios";

const DestinationsList = () => {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/destinations")
      .then((res) => setDestinations(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">All Destinations</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {destinations.map((dest) => (
          <div key={dest._id} className="bg-white p-4 rounded shadow">
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="text-xl font-semibold">{dest.name}</h3>
            <p className="text-gray-500 text-sm mb-2">{dest.country}</p>
            <p className="text-gray-700">{dest.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationsList;
