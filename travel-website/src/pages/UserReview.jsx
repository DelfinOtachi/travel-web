import React from "react";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Jane Doe",
    rating: 5,
    comment: "Amazing experience! Highly recommend!",
  },
  {
    name: "John Smith",
    rating: 4,
    comment: "Great service and smooth booking process.",
  },
  {
    name: "Emily Johnson",
    rating: 3,
    comment: "Good overall, but room for improvement.",
  },
];

const UserReviews = () => {
  return (
    <section className="container mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">User Reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">{review.name}</h3>
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`h-5 w-5 ${
                    i < review.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-600">{review.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UserReviews;
