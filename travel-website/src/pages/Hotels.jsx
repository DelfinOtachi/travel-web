import React, { useState } from 'react';

const HotelSearchPage = () => {
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('All');
  const [rating, setRating] = useState('All');

  const hotels = [
    {
      id: 1,
      name: 'Hotel Paradise',
      location: 'Paris, France',
      price: 200,
      rating: 4.5,
      image: '/hotel-paradise.jpg',
    },
    {
      id: 2,
      name: 'Ocean View Resort',
      location: 'Bali, Indonesia',
      price: 150,
      rating: 4.0,
      image: '/ocean-view-resort.jpg',
    },
    {
      id: 3,
      name: 'Grand Royal Hotel',
      location: 'New York, USA',
      price: 300,
      rating: 5.0,
      image: '/grand-royal-hotel.jpg',
    },
    // Add more hotels as needed
  ];

  const filteredHotels = hotels.filter(hotel => {
    // Filter by location
    if (location && !hotel.location.toLowerCase().includes(location.toLowerCase())) {
      return false;
    }

    // Filter by price range
    if (priceRange !== 'All' && hotel.price > parseInt(priceRange)) {
      return false;
    }

    // Filter by rating
    if (rating !== 'All' && hotel.rating < parseFloat(rating)) {
      return false;
    }

    return true;
  });

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="relative w-full h-64 bg-cover bg-center" style={{ backgroundImage: "url('/hotel-banner.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white">Find Your Perfect Hotel</h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="container mx-auto py-6 px-4">
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Enter Location"
            className="border p-2 rounded w-full"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <select
            className="border p-2 rounded w-full"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            <option value="All">All Prices</option>
            <option value="200">Up to $200</option>
            <option value="300">Up to $300</option>
            <option value="400">Up to $400</option>
            <option value="500">Up to $500</option>
          </select>
          <select
            className="border p-2 rounded w-full"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="All">All Ratings</option>
            <option value="4">4 Stars & Up</option>
            <option value="4.5">4.5 Stars & Up</option>
            <option value="5">5 Stars</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mt-2">
            Search
          </button>
        </div>
      </div>

      {/* Hotel Listings */}
      <section className="container mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">Available Hotels</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredHotels.map((hotel) => (
            <div key={hotel.id} className="bg-white p-4 rounded-lg shadow-md">
              <img src={hotel.image} alt={hotel.name} className="w-full h-40 object-cover rounded-md" />
              <div className="mt-4">
                <h3 className="text-lg font-semibold">{hotel.name}</h3>
                <p className="text-gray-600">{hotel.location}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-yellow-500">⭐ {hotel.rating}</span>
                  <span className="text-blue-600">${hotel.price}/night</span>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HotelSearchPage;
