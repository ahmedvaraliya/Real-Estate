import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Search,
  Home,
  Building,
  Phone,
  User,
  Filter,
} from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const navLinks = [
    { name: "Home", path: "/", icon: <Home className="w-5 h-5" /> },
    { name: "Properties", path: "/properties", icon: <Building className="w-5 h-5" /> },
    { name: "About Us", path: "/about", icon: <User className="w-5 h-5" /> },
    { name: "Services", path: "/services", icon: <User className="w-5 h-5" /> },
    { name: "Contact", path: "/contact", icon: <Phone className="w-5 h-5" /> },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    setSearchOpen(false);
  };

  const handleFilterChange = (e) => {
    const selectedFilter = e.target.value;
    setFilter(selectedFilter);
    console.log("Filter Applied:", selectedFilter);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 12 }}
      className="bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg fixed w-full z-50 border-b border-pink-400"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-around items-center h-20">
          {/* Logo/Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <Home className="text-pink-600 w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-white">Real Estate</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-8">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center space-x-2 hover:text-yellow-200 transition-colors"
                  >
                    <span>{link.icon}</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Search Btn
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="hover:text-yellow-200 transition-colors"
            >
              <Search className="w-6 h-6" />
            </button> */}

            {/* Filter Dropdown */}
            {/* <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <select
                value={filter}
                onChange={handleFilterChange}
                className="px-3 py-1 rounded-md bg-white text-pink-600 font-medium focus:outline-none"
              >
                <option value="All">All</option>
                <option value="Villa">Villas</option>
                <option value="Apartment">Apartments</option>
                <option value="Flat">Flats</option>
                <option value="Plot">Plots</option>
                <option value="Farmhouse">Farmhouses</option>
              </select>
            </div> */}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden hover:text-yellow-200 transition-colors"
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Desktop Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="hidden md:block pb-4"
            >
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 rounded-full bg-white text-pink-600 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-300"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-pink-600 hover:text-yellow-400"
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-pink-600 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 rounded-full bg-white text-pink-600 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-300"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-pink-600 hover:text-yellow-400"
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>

              {/* Mobile Links */}
              <ul className="space-y-3">
                {navLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-pink-500 transition-colors"
                    >
                      <span>{link.icon}</span>
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mobile Filter */}
              <div className="px-4">
                <label className="block mb-1">Filter:</label>
                <select
                  value={filter}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 rounded-md bg-white text-pink-600 font-medium focus:outline-none"
                >
                  <option value="All">All</option>
                  <option value="Villa">Villas</option>
                  <option value="Apartment">Apartments</option>
                  <option value="Flat">Flats</option>
                  <option value="Plot">Plots</option>
                  <option value="Farmhouse">Farmhouses</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
