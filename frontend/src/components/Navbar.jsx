/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import carematrixlogo from "../assets/carematrixlogo.png";
import upload_area from "../assets/upload_area.png";
import dropdown_icon from "../assets/dropdown_icon.svg";

const Navbar = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("authToken"));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setToken(localStorage.getItem("authToken"));
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setToken(null);
    navigate("/Login");
    setIsMenuOpen(false);
  };

  return (
    <div className="relative flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400">
      <img
        className="w-44 h-auto object-contain cursor-pointer"
        src={carematrixlogo}
        alt="Care Matrix Logo"
        onClick={() => navigate("/")}
      />

      {/* Hamburger Menu Button */}
      <button
        className="md:hidden p-2 z-30"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex items-start gap-10 font-medium text-base">
        <NavLink to="/"><li className="py-1">Home</li></NavLink>
        <NavLink to="/OPD"><li className="py-1">OPD</li></NavLink>
        {/* <NavLink to="/Lab"><li className="py-1">Lab</li></NavLink> */}
        <NavLink to="/LabAdmin"><li className="py-1">LabAdmin</li></NavLink>
        <NavLink to="/About"><li className="py-1">About</li></NavLink>
      </ul>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white z-20 shadow-lg">
          <ul className="flex flex-col items-center gap-4 p-4 font-medium">
            <NavLink to="/" onClick={() => setIsMenuOpen(false)}><li>Home</li></NavLink>
            <NavLink to="/OPD" onClick={() => setIsMenuOpen(false)}><li>OPD</li></NavLink>
            {/* <NavLink to="/Lab" onClick={() => setIsMenuOpen(false)}><li>Lab</li></NavLink> */}
            <NavLink to="/LabAdmin" onClick={() => setIsMenuOpen(false)}><li>LabAdmin</li></NavLink>
            <NavLink to="/About" onClick={() => setIsMenuOpen(false)}><li>About</li></NavLink>
            {token ? (
              <li>
                <button onClick={handleLogout} className="text-red-600">Log Out</button>
              </li>
            ) : (
              <li>
                <button
                  onClick={() => {
                    navigate("/Login");
                    setIsMenuOpen(false);
                  }}
                  className="bg-primary text-white px-6 py-2 rounded-full"
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Desktop Profile Section */}
      <div className="hidden md:flex items-center gap-4">
        {token ? (
          <div className="flex items-center gap-2 cursor-pointer group relative">
            <img className="w-10 rounded-full" src={upload_area} alt="User" />
            <img className="w-2.5" src={dropdown_icon} alt="Dropdown" />
            <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                <p onClick={handleLogout} className="hover:text-black cursor-pointer">Log Out</p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/Login")}
            className="bg-primary text-white px-8 py-3 rounded-full font-light"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;