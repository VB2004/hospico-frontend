import { Link } from "react-router-dom";
import DomainAddIcon from "@mui/icons-material/DomainAdd";
import { useState } from "react";

const Navbar = () => {
  const [showResourcesDropdown, setShowResourcesDropdown] = useState(false);

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText("+91-9876543210");
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className=" px-4 py-3 sm:py-4">
        {/* Mobile Layout */}
        <div className="md:hidden flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <DomainAddIcon className="text-blue-600" />
            <span className="font-bold text-blue-700 text-lg sm:text-xl">
              HospiCo
            </span>
          </Link>

          <button
            onClick={() => setShowResourcesDropdown(!showResourcesDropdown)}
            className="p-2 text-gray-700 hover:text-blue-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <DomainAddIcon className="text-blue-600" />
            <span className="font-bold text-blue-700 text-xl">HospiCo</span>
          </Link>

          {/* Center Navigation */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              to="/hospitals"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Find Hospitals
            </Link>

            <Link
              to="/emergency"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Emergency
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowResourcesDropdown(!showResourcesDropdown)}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center gap-1"
              >
                Resources
                <svg
                  className={`w-4 h-4 transition-transform ${
                    showResourcesDropdown ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {showResourcesDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  >
                    Healthcare Guides
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  >
                    Medical Specialties
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  >
                    FAQ
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Side Items */}
          <div className="flex items-center gap-3 lg:gap-6">
            <button
              onClick={copyPhoneNumber}
              className="hidden lg:block text-gray-700 hover:text-blue-600 font-medium transition-colors cursor-pointer text-sm"
            >
              +91-9876543210
            </button>

            <Link
              to="/partner-login"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm lg:text-base"
            >
              Partner Portal
            </Link>

            <Link
              to="/book-appointment"
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 lg:px-4 py-2 rounded-lg font-medium transition-colors text-sm lg:text-base"
            >
              Book Appointment
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {showResourcesDropdown && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <Link
                to="/hospitals"
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setShowResourcesDropdown(false)}
              >
                Find Hospitals
              </Link>
              <Link
                to="/emergency"
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setShowResourcesDropdown(false)}
              >
                Emergency
              </Link>
              <div className="space-y-2">
                <span className="text-gray-700 font-medium">Resources</span>
                <div className="ml-4 space-y-1">
                  <a
                    href="#"
                    className="block text-gray-600 hover:text-blue-600 py-1"
                  >
                    Healthcare Guides
                  </a>
                  <a
                    href="#"
                    className="block text-gray-600 hover:text-blue-600 py-1"
                  >
                    Medical Specialties
                  </a>
                  <a
                    href="#"
                    className="block text-gray-600 hover:text-blue-600 py-1"
                  >
                    FAQ
                  </a>
                </div>
              </div>
              <button
                onClick={copyPhoneNumber}
                className="text-gray-700 hover:text-blue-600 font-medium py-2 text-left"
              >
                +91-9876543210
              </button>
              <Link
                to="/partner-login"
                className="text-gray-700 hover:text-blue-600 font-medium py-2"
                onClick={() => setShowResourcesDropdown(false)}
              >
                Partner Portal
              </Link>
              <Link
                to="/book-appointment"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors inline-block text-center"
                onClick={() => setShowResourcesDropdown(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
