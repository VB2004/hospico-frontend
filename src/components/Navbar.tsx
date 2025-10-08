import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Search, MapPin, Calendar, Users, Globe2, Phone, User, Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Main Navigation */}
        <div className="flex items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-2 rounded-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 text-transparent bg-clip-text">
              HospiCo
            </span>
          </Link>

          {/* Main Menu - Desktop */}
          <div className="hidden lg:flex items-center space-x-8 ml-12">
            <Link to="/hospitals" className="text-gray-700 hover:text-blue-600 transition-colors">Find Hospitals</Link>
            {/* <Link to="/popularspecialties" className="text-gray-700 hover:text-blue-600 transition-colors">Specialties</Link> */}
            <Link to="/emergency" className="text-gray-700 hover:text-blue-600 transition-colors">Emergency</Link>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
                Resources
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                <Link to="/resources" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Health Resources</Link>
                <Link to="/blog" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Blog</Link>
                <Link to="/faqs" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">FAQs</Link>
              </div>
            </div>
            {/* <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link> */}
          </div>

          {/* Right Menu - Desktop */}
          <div className="hidden lg:flex items-center space-x-6 ml-auto">
            <a href="tel:1234567890" className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
              <Phone className="h-5 w-5" />
              <span>1-234-567-890</span>
            </a>
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600"
              >
                <User className="h-5 w-5" />
                <span>Account</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2">
                  <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">My Profile</Link>
                  <Link to="/appointments" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">My Appointments</Link>
                  <Link to="/reports" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">Medical Reports</Link>
                  <hr className="my-2" />
                  <button className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50">Sign Out</button>
                </div>
              )}
            </div>
            <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-200">
              Book Appointment
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden ml-auto p-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="space-y-4">
              <Link to="/hospitals" className="block py-2 text-gray-700 hover:text-blue-600">Find Hospitals</Link>
              <Link to="/specialties" className="block py-2 text-gray-700 hover:text-blue-600">Specialties</Link>
              <Link to="/emergency" className="block py-2 text-gray-700 hover:text-blue-600">Emergency</Link>
              <Link to="/resources" className="block py-2 text-gray-700 hover:text-blue-600">Resources</Link>
              <Link to="/contact" className="block py-2 text-gray-700 hover:text-blue-600">Contact</Link>
              <hr className="my-4" />
              <Link to="/profile" className="block py-2 text-gray-700 hover:text-blue-600">My Profile</Link>
              <Link to="/appointments" className="block py-2 text-gray-700 hover:text-blue-600">My Appointments</Link>
              <button className="w-full mt-4 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-200">
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}