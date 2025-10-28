import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Stocks = () => {
  const [market, setMarket] = useState("NSE");
  const [selectedStock, setSelectedStock] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const stocks = [
    { symbol: "RELIANCE", name: "Reliance Industries", price: 2450, change: "+1.2%" },
    { symbol: "TCS", name: "Tata Consultancy Services", price: 3600, change: "+0.8%" },
    { symbol: "INFY", name: "Infosys", price: 1450, change: "-0.5%" },
    { symbol: "HDFCBANK", name: "HDFC Bank", price: 1650, change: "+0.3%" },
    { symbol: "ICICIBANK", name: "ICICI Bank", price: 820, change: "-0.2%" },
    { symbol: "LT", name: "Larsen & Toubro", price: 2100, change: "+1.5%" },
    { symbol: "AXISBANK", name: "Axis Bank", price: 940, change: "+0.6%" },
    { symbol: "HINDUNILVR", name: "Hindustan Unilever", price: 2500, change: "-0.7%" },
    { symbol: "SBIN", name: "State Bank of India", price: 540, change: "+1.0%" },
    { symbol: "MARUTI", name: "Maruti Suzuki", price: 8700, change: "-0.3%" },
  ];

  const ipos = [
    { name: "Zeta Corp", issuePrice: "₹500-550", openDate: "28 Oct 2025" },
    { name: "Green Energy Ltd", issuePrice: "₹120-130", openDate: "05 Nov 2025" },
    { name: "FinTech Solutions", issuePrice: "₹350-370", openDate: "12 Nov 2025" },
  ];

  // Dummy data for stock graph
  const dummyGraphData = [
    { time: "Mon", price: 2400 },
    { time: "Tue", price: 2420 },
    { time: "Wed", price: 2435 },
    { time: "Thu", price: 2450 },
    { time: "Fri", price: 2440 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-green-400 mb-4">Stocks & Market</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Track Nifty 50 stocks, upcoming IPOs, and choose between BSE and NSE.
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

      {/* Stock Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {stocks.map((stock, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl flex flex-col items-center text-center cursor-pointer shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedStock(stock)}
          >
            <h3 className="text-xl font-bold mb-1">{stock.symbol}</h3>
            <p className="text-gray-300 mb-2">{stock.name}</p>
            <p className="text-white font-semibold text-lg">₹{stock.price.toLocaleString()}</p>
            <p className={stock.change.startsWith("+") ? "text-green-400" : "text-red-400"}>
              {stock.change}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Upcoming IPOs */}
      <div className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-green-400 mb-6 text-center">Upcoming IPOs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ipos.map((ipo, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl flex flex-col items-center text-center shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <h3 className="text-xl font-bold mb-2">{ipo.name}</h3>
              <p className="text-gray-300 mb-2">Issue Price: {ipo.issuePrice}</p>
              <p className="text-white font-semibold">Open Date: {ipo.openDate}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Buy Modal */}
      <AnimatePresence>
        {selectedStock && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStock(null)}
          >
            <motion.div
              className="bg-gray-900 p-8 rounded-2xl max-w-md w-full text-center relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-green-400 mb-4">{selectedStock.name}</h2>
              <p className="text-gray-300 mb-4">
                Price per Share: ₹{selectedStock.price.toLocaleString()}
              </p>

              {/* Stock Graph */}
              <div className="w-full h-40 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dummyGraphData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#555" />
                    <XAxis dataKey="time" stroke="#ccc" />
                    <YAxis stroke="#ccc" />
                    <Tooltip contentStyle={{ backgroundColor: "#333", border: "none" }} />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#00ff7f"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <button
                  className="px-4 py-2 bg-gray-700 rounded-xl font-bold hover:bg-gray-600 transition"
                  onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-20 text-center px-4 py-2 rounded-xl text-white font-semibold"
                />
                <button
                  className="px-4 py-2 bg-gray-700 rounded-xl font-bold hover:bg-gray-600 transition"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  +
                </button>
              </div>

              <p className="text-gray-300 mb-4">
                Total: ₹{(selectedStock.price * quantity).toLocaleString()}
              </p>

              <motion.button
                className="bg-green-500 hover:bg-blue-500 px-6 py-3 rounded-full font-semibold text-black w-full mb-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert(`Bought ${quantity} shares of ${selectedStock.name}`)}
              >
                Buy
              </motion.button>

              <button
                className="absolute top-3 right-3 text-gray-400 hover:text-white font-bold text-xl"
                onClick={() => setSelectedStock(null)}
              >
                &times;
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Stocks;
