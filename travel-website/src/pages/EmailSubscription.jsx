import React, { useState } from "react";

export const EmailSubscription = () => {
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate an API or service for actual subscription logic
    setSuccessMessage("Thank you for subscribing! You'll receive the latest updates.");
    setEmail(""); // Clear the input field
  };

  return (
    <section className="bg-blue-600 py-12 px-4 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">Inspiration Delivered Straight to Your Inbox</h2>
      <p className="text-lg mb-6">
        Be the first to know about trending travel topics and exclusive discounts from Travel Center.
      </p>
      
      <form onSubmit={handleSubmit} className="flex justify-center">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="p-3 rounded-l-md text-gray-800"
          required
        />
        <button
          type="submit"
          className="bg-yellow-400 p-3 rounded-r-md text-gray-800 font-semibold hover:bg-yellow-500 transition"
        >
          Subscribe
        </button>
      </form>

      {successMessage && <p className="mt-4 text-green-400">{successMessage}</p>}
    </section>
  );
};

