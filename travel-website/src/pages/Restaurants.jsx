import React from "react";

const restaurants = [
  { name: "Le Gourmet", location: "Paris, France" },
  { name: "Island Bites", location: "Bali, Indonesia" }
];

const Restaurants = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-600">Restaurants</h2>
      <ul className="mt-4">
        {restaurants.map((restaurant, index) => (
          <li key={index} className="py-2">
            {restaurant.name} - {restaurant.location}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Restaurants;
