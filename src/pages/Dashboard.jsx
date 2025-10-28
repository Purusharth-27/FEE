import React from "react";
import { motion } from "framer-motion";

const Dashboard = () => {
  const cards = [
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfIYf2Q7DXpDwRlmMkYxtd6y9JytryxKZuDw&s",
      title: "Real-time Stocks",
      description: "Track live stock prices, F&O data, and market trends instantly.",
    },
    {
      image: "https://appreciatewealth.com/blog/wp-content/uploads/2023/02/Mutual-Funds-1024x576.png",
      title: "Mutual Funds",
      description: "Get insights on top mutual funds and manage your portfolio effortlessly.",
    },
    {
      image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=400&q=80",
      title: "Financial Growth",
      description: "Analyze your investments and plan your wealth for long-term growth.",
    },
  ];

  return (
    <div className="min-h-[90vh] bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white flex flex-col items-center pt-10 px-6">
      
      {/* Main Title with blur/glow effect */}
      <h1 className="text-5xl md:text-6xl font-bold text-center text-green-400 relative">
        <span className="absolute inset-0 blur-2xl opacity-40 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg"></span>
        <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-300 to-green-500">
          Grow Your Wealth
        </span>
      </h1>
      
      {/* Subtitle */}
      <p className="text-gray-400 text-center mt-4 text-lg md:text-xl max-w-2xl">
        Built for a growing India. Track stocks, F&O, and mutual funds all in one place.
      </p>
      
      {/* Animated Call-to-action button */}
      <motion.button
        className="mt-8 bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg"
        whileHover={{
          scale: 1.1,
          boxShadow: "0px 0px 20px rgba(72, 255, 0, 0.6), 0px 0px 40px rgba(0, 128, 255, 0.5)",
          transition: { type: "spring", stiffness: 300, damping: 15 },
        }}
        whileTap={{ scale: 0.95 }}
      >
        Get Started
      </motion.button>

      {/* Feature Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl flex flex-col items-center text-center cursor-pointer"
            whileHover={{
              scale: 1.05,
              rotateX: 5,
              rotateY: -5,
              transition: { type: "spring", stiffness: 200, damping: 10 },
            }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={card.image}
              alt={card.title}
              className="rounded-lg mb-4 w-full h-40 object-cover"
            />
            <h3 className="text-xl font-bold mb-2">{card.title}</h3>
            <p className="text-gray-300">{card.description}</p>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
