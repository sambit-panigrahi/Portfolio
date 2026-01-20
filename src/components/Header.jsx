import React from "react";
import { Link } from "react-scroll";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        
        <h2 className="text-4xl font-bold text-white">
            Sambit <span className="text-blue-400">Panigrahi</span>
          </h2>

        <nav className="hidden md:flex space-x-6 text-gray-200 font-medium">
          {["home","about","skills","projects","experience","contact"].map(item => (
            <Link
              key={item}
              to={item}
              smooth
              duration={500}
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
