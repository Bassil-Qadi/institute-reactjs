// src/components/Navbar.tsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icons (install: npm i lucide-react)
import Icon from "@/components/icon/Icon";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-20 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Icon icon="HeroAcademicCap" size='text-xl' className='text-blue-500 w-6 h-6 me-2' />
            Educator
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-700 hover:text-blue-600">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600">
              About
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600">
              Services
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600">
              Contact
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
          <LanguageSwitcher />
        </div>
      </div>


      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-2">
            <a
              href="#"
              className="block text-gray-700 hover:bg-gray-100 rounded-md px-3 py-2"
            >
              Home
            </a>
            <a
              href="#"
              className="block text-gray-700 hover:bg-gray-100 rounded-md px-3 py-2"
            >
              About
            </a>
            <a
              href="#"
              className="block text-gray-700 hover:bg-gray-100 rounded-md px-3 py-2"
            >
              Services
            </a>
            <a
              href="#"
              className="block text-gray-700 hover:bg-gray-100 rounded-md px-3 py-2"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
