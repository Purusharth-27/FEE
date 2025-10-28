import React from 'react';
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <div className="w-full bg-gray-900 bg-opacity-70 backdrop-blur-md text-gray-300 py-8 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
        
        {/* Logo/Brand */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-2xl font-bold text-green-400">Trading & Co</h2>
          <p className="text-gray-400 text-sm">Track your investments and grow your wealth.</p>
        </div>

        {/* Links */}
        <div className="flex gap-6 mb-4 md:mb-0">
          <Link to="/" className="hover:text-green-400 transition">Home</Link>
          <Link to="/portfolio" className="hover:text-green-400 transition">Portfolio</Link>
          <a href="#" className="hover:text-green-400 transition">About</a>
          <a href="#" className="hover:text-green-400 transition">Contact</a>
        </div>

        {/* Extra Info */}
        <div className="text-gray-400 text-sm text-center md:text-right">
          Built with ❤️ for a growing India
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 mt-6 text-sm">
        &copy; {new Date().getFullYear()} Trading & Co. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
