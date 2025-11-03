import React, { useState, useEffect } from "react";
import Paris from "../images/paris.jpg";
import bali from "../images/Bali_jungle.webp";
import Cairo from "../images/Egypt_stone.webp";

const destinations = [
  {
    id: 1,
    name: "Paris, France",
    description: "Experience the magic of the city of lights and love.",
    image: Paris, // use the imported variable
  },
  {
    id: 2,
    name: "Bali, Indonesia",
    description: "Discover tropical paradise with stunning beaches.",
    image: bali, // use the imported variable
  },
  {
    id: 3,
    name: "Cairo, Egypt",
    description: "Explore the ancient history and vibrant culture.",
    image: Cairo, // use the imported variable
  },
];

const SimpleCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const length = destinations.length;

  // Auto-slide every 5 seconds (optional)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % length);
    }, 5000);
    return () => clearInterval(timer);
  }, [length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + length) % length);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % length);
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Slider Container */}
      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {destinations.map((dest) => (
          <div key={dest.id} className="min-w-full p-4">
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  {dest.name}
                </h3>
                <p className="text-gray-600 mt-2">{dest.description}</p>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-300">
                  Explore
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-300 p-2 rounded-full hover:bg-gray-400"
      >
        Prev
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-300 p-2 rounded-full hover:bg-gray-400"
      >
        Next
      </button>
    </div>
  );
};

export default SimpleCarousel;
