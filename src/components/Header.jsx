import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header className="bg-black/80 backdrop-blur-lg text-white flex items-center justify-between px-8 py-4 shadow-lg border-b border-white/30">
            <Link to="/" className="text-3xl font-bold text-green-400 hover:text-blue-400 transition">
                Trading & Co
            </Link>

            <nav className="flex items-center gap-8">
                <Link to="/portfolio" className="hover:text-green-400 transition">
                    Portfolio
                </Link>
                <Link to="/stocks" className="hover:text-green-400 transition">
                    Stocks
                </Link>
                <Link to="/future" className="hover:text-green-400 transition">
                    F&O
                </Link>
                <Link to="/mutual" className="hover:text-green-400 transition">
                    Mutual Funds
                </Link>

                <Link
                    to="/login"
                    className="bg-green-500 hover:bg-blue-500 px-4 py-2 rounded-xl text-white font-semibold transition"
                >
                    Login / Signup
                </Link>
            </nav>
        </header>
    );
};

export default Header;
