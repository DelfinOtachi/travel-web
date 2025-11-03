import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



import France from "../images/france.jpeg";
import Bali from "../images/Bali_jungle.webp";
import Cairo from "../images/Egypt_stone.webp";

const destinations = [
  { id: 1, name: "Paris, France", description: "City of lights and love.", image: France },
  { id: 2, name: "Bali, Indonesia", description: "Tropical paradise beaches.", image: Bali },
  { id: 3, name: "Cairo, Egypt", description: "Ancient wonders and pyramids.", image: Cairo },
];

const PopularDestinationsSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">Popular Destinations</h2>
      <Slider {...settings}>
        {destinations.map((dest) => (
          <div key={dest.id} className="p-4">
            <div className="bg-white shadow-lg rounded-lg overflow-hidden text-center">
            <img
  src={dest.image}
  alt={dest.name}
  className="w-64 h-40 object-cover rounded-md"
/>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{dest.name}</h3>
                <p className="text-gray-600 mt-2">{dest.description}</p>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  Explore
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default PopularDestinationsSlider;
