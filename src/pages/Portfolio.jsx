import React from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Portfolio = () => {
  const profile = {
    name: "Purusharth",
    email: "puru@chitkara.edu.in",
    avatar: "https://hips.hearstapps.com/hmg-prod/images/dog-puppy-on-garden-royalty-free-image-1586966191.jpg?crop=0.752xw:1.00xh;0.175xw,0&resize=1200:*",
    totalInvestment: 275000,
  };

  const investments = [
    {
      name: "Reliance Industries",
      type: "Stock",
      value: 150000,
      change: "+2.3%",
      color: "from-green-400 to-green-600",
    },
    {
      name: "HDFC Mutual Fund",
      type: "Mutual Fund",
      value: 75000,
      change: "+1.1%",
      color: "from-blue-400 to-blue-600",
    },
    {
      name: "Tata Motors",
      type: "Stock",
      value: 50000,
      change: "-0.8%",
      color: "from-red-400 to-red-600",
    },
  ];

  const portfolioData = [
    { date: "Jan", value: 200000 },
    { date: "Feb", value: 210000 },
    { date: "Mar", value: 195000 },
    { date: "Apr", value: 220000 },
    { date: "May", value: 230000 },
    { date: "Jun", value: 240000 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white flex flex-col items-center px-6 py-16">

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-green-400 relative">
          <span className="absolute inset-0 blur-2xl opacity-30 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg"></span>
          <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-300 to-green-500">
            Your Portfolio
          </span>
        </h1>
        <p className="text-gray-400 mt-4 text-lg max-w-2xl">
          Track your investments, performance, and portfolio growth at a glance.
        </p>
      </div>

      {/* Profile Section */}
      <motion.div
        className="flex flex-col md:flex-row items-center bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl w-full max-w-4xl mb-12 shadow-lg"
        whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 200 } }}
      >
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-24 h-24 rounded-full mb-4 md:mb-0 md:mr-6 border-4 border-green-400"
        />
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold mb-1">{profile.name}</h2>
          <p className="text-gray-400 mb-2">{profile.email}</p>
          <p className="text-white font-semibold">
            Total Investment: ₹{profile.totalInvestment.toLocaleString()}
          </p>
        </div>
      </motion.div>

      {/* Investment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {investments.map((inv, idx) => (
          <motion.div
            key={idx}
            className={`bg-gray-900 bg-opacity-50 backdrop-blur-md p-6 rounded-xl flex flex-col items-center text-center cursor-pointer shadow-lg`}
            whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 200 } }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`w-12 h-12 rounded-full mb-4 bg-gradient-to-r ${inv.color} flex items-center justify-center`}>
              <span className="text-white font-bold text-lg">{inv.name[0]}</span>
            </div>
            <h3 className="text-xl font-bold mb-1">{inv.name}</h3>
            <p className="text-gray-300 mb-2">{inv.type}</p>
            <p className="text-white font-semibold text-lg">₹{inv.value.toLocaleString()}</p>
            <p className={`mt-1 ${inv.change.startsWith('+') ? "text-green-400" : "text-red-400"} font-medium`}>
              {inv.change}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Portfolio Chart */}
      <div className="mt-16 w-full max-w-6xl bg-gray-900 bg-opacity-50 backdrop-blur-md rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-green-400">Portfolio Performance</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={portfolioData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip contentStyle={{ backgroundColor: "#1f2937", borderRadius: "8px", border: "none" }} />
            <Line type="monotone" dataKey="value" stroke="#4ade80" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Add New Investment Button */}
      <motion.button
        className="mt-12 bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg"
        whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(72, 255, 0, 0.6), 0px 0px 40px rgba(0, 128, 255, 0.5)" }}
        whileTap={{ scale: 0.95 }}
      >
        Add New Investment
      </motion.button>

    </div>
  );
};

export default Portfolio;
