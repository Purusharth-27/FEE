import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-gray-800 px-6">
      <motion.div
        className="bg-gray-900 bg-opacity-50 backdrop-blur-md rounded-2xl p-8 w-full max-w-md text-white shadow-lg"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-green-400 text-center mb-5">
          Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-3 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          <motion.button
            type="submit"
            className="mt-3 bg-green-500 hover:bg-blue-500 text-black font-semibold py-3 rounded-full shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
        </form>

        <p className="text-gray-400 text-center mt-3">
          Don't have an account?{" "}
          <Link to="/signup" className="text-green-400 cursor-pointer hover:text-blue-400">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
