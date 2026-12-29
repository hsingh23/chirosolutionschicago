"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FaBars, FaTimes, FaCalendar } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/plans", label: "Plans", hidden: true },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-md"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-gray-900">
          Natural Chiropractic Solutions
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.filter(item => !item.hidden).map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors text-gray-800 hover:text-blue-600">
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.schedulicity.com/scheduling/NCST6P"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full transition-colors bg-blue-600 text-white hover:bg-blue-700"
            >
              <FaCalendar size={16} />
              Book Now
            </a>
          </div>
          <button onClick={toggleMenu} className="md:hidden focus:outline-none text-gray-800">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-4 bg-white rounded-lg shadow-lg"
            >
              {menuItems.filter(item => !item.hidden).map((item) => (
                <Link key={item.href} href={item.href} className="block py-3 px-4 text-gray-800 hover:bg-gray-100 rounded-lg" onClick={toggleMenu}>
                  {item.label}
                </Link>
              ))}
              <a
                href="https://www.schedulicity.com/scheduling/NCST6P"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-3 px-4 text-blue-600 hover:bg-blue-50 rounded-lg font-medium"
                onClick={toggleMenu}
              >
                Book Appointment
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
