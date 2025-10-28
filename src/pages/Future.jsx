import React, { useState } from "react";
import { motion } from "framer-motion";

const Future = () => {
  const [market, setMarket] = useState("NSE");

  const futures = [
    { symbol: "NIFTY", expiry: "30 Oct 2025", price: 20000, change: "+0.5%" },
    { symbol: "BANKNIFTY", expiry: "30 Oct 2025", price: 44000, change: "-0.3%" },
    { symbol: "RELIANCE", expiry: "30 Oct 2025", price: 2450, change: "+1.2%" },
    { symbol: "TCS", expiry: "30 Oct 2025", price: 3600, change: "+0.8%" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-green-400 mb-4">F&O</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Track futures contracts and choose between BSE and NSE.
        </p>

        {/* Market Selector */}
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => setMarket("BSE")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              market === "BSE" ? "bg-green-500 text-black" : "bg-gray-700 text-white"
            }`}
          >
            BSE
          </button>
          <button
            onClick={() => setMarket("NSE")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              market === "NSE" ? "bg-green-500 text-black" : "bg-gray-700 text-white"
            }`}
          >
            NSE
          </button>
        </div>
      </div>

      {/* Future Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {futures.map((fut, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl flex flex-col items-center text-center cursor-pointer shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h3 className="text-xl font-bold mb-1">{fut.symbol}</h3>
            <p className="text-gray-300 mb-2">Expiry: {fut.expiry}</p>
            <p className="text-white font-semibold text-lg">₹{fut.price.toLocaleString()}</p>
            <p className={fut.change.startsWith("+") ? "text-green-400" : "text-red-400"}>
              {fut.change}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Future;
