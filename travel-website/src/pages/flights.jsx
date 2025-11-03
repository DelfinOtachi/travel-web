import React from "react";
import UserReviews from "./UserReview"; // ✅ Notice the curly braces 
import { SearchFilterSection } from "./searchFilter";
import { EmailSubscription } from "./EmailSubscription";

const FlightsPage = () => {
  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="relative w-full h-64 bg-cover bg-center" style={{ backgroundImage: "url('/flights-banner.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white">Find Your Perfect Flight</h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="container mx-auto py-6 px-4">
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row gap-4">
          <input type="text" placeholder="Departure" className="border p-2 rounded w-full" />
          <input type="text" placeholder="Destination" className="border p-2 rounded w-full" />
          <input type="date" className="border p-2 rounded w-full" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Search</button>
        </div>
      </div>

      {/* Flight Types */}
      <section className="container mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">Flight Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {["Economy", "Business", "First Class", "Private Jet"].map((type) => (
            <div key={type} className="bg-white p-4 rounded-lg shadow-md text-center">
              <h3 className="text-lg font-semibold">{type}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Airlines */}
      <section className="container mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">Airlines</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Emirates", "Qatar Airways", "British Airways", "Lufthansa"].map((airline) => (
            <div key={airline} className="bg-white p-4 rounded-lg shadow-md text-center">
              <h3 className="text-lg font-semibold">{airline}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Flight Destinations */}
      <section className="container mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">Flight Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["USA", "France", "Japan", "Australia"].map((country) => (
            <div key={country} className="bg-white p-4 rounded-lg shadow-md text-center">
              <h3 className="text-lg font-semibold">{country}</h3>
              <p className="text-gray-600">Top flight destinations available</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">See More</button>
            </div>
          ))}
        </div>
      </section>
      <section>
        <UserReviews/>
      </section>
      <section>
      <SearchFilterSection/>
      </section>
      <section>
      <EmailSubscription/>
      </section>
    </div>
  );
};

export default FlightsPage;
