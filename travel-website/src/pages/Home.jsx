import React from "react";
import { motion } from "framer-motion";
import PopularDestinationsSlider from "../components/PopularDestinationsSlider"

const Home = () => {
  return (
    <div className="flex h-screen">
      {/* Left column: Video (30% width) */}
      <motion.div
        className="relative"
        style={{ width: "30%" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <video
          className="w-full h-full object-cover"
          src="/travel.mp4" // video from public folder
          autoPlay
          loop
          muted
          playsInline
        />
      </motion.div>

      {/* Right column: Content (70% width) */}
      <motion.div
        className="flex flex-col items-center justify-center p-10"
        style={{ width: "70%" }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl font-bold text-blue-700">
          Welcome to Travel Explorer
        </h1>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-all">
  Explore
</button>

        <p className="text-gray-600 mt-4">
          Find the best destinations, hotels, and restaurants.
        </p>
        <PopularDestinationsSlider />

      </motion.div>
    </div>
  );
};

export default Home;
