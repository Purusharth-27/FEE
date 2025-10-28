import React, { useState } from "react";
import { motion } from "framer-motion";

const Mutual = () => {
  const [market, setMarket] = useState("NSE");

  const mutualFunds = [
    { name: "HDFC Equity Fund", type: "Equity", nav: 350, change: "+1.2%" },
    { name: "ICICI Balanced Fund", type: "Balanced", nav: 120, change: "+0.5%" },
    { name: "SBI Large Cap Fund", type: "Equity", nav: 180, change: "-0.3%" },
    { name: "Axis Small Cap Fund", type: "Equity", nav: 95, change: "+1.0%" },
    { name: "Kotak Debt Fund", type: "Debt", nav: 105, change: "+0.2%" },
    { name: "Mirae Mid Cap Fund", type: "Equity", nav: 220, change: "+0.8%" },
    { name: "UTI Flexi Cap Fund", type: "Equity", nav: 150, change: "-0.5%" },
    { name: "Aditya Birla Tax Saver", type: "ELSS", nav: 90, change: "+1.5%" },
    { name: "Franklin India Fund", type: "Equity", nav: 310, change: "+0.3%" },
    { name: "Nippon India Growth Fund", type: "Equity", nav: 175, change: "-0.2%" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-green-400 mb-4">Mutual Funds</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Explore mutual funds, track NAV, performance, and choose between NSE and BSE.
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

      {/* Mutual Fund Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {mutualFunds.map((fund, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl flex flex-col items-center text-center cursor-pointer shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h3 className="text-xl font-bold mb-1">{fund.name}</h3>
            <p className="text-gray-300 mb-2">{fund.type} Fund</p>
            <p className="text-white font-semibold text-lg">NAV: ₹{fund.nav}</p>
            <p className={fund.change.startsWith("+") ? "text-green-400" : "text-red-400"}>
              {fund.change}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Mutual;
