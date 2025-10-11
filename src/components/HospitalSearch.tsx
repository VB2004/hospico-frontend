import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  defaultCity?: string;
}

const HospitalSearch = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("Vijayawada");

  const handleSearch = () => {
    // Navigate to protected page with query params
    const params = new URLSearchParams({
      q: encodeURIComponent(searchText),
      loc: encodeURIComponent(selectedLocation),
    });
    navigate(`/find-hospitals?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 sm:p-6">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              className="block w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search hospitals, specialties…"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          <div className="relative flex-1 sm:flex-initial sm:w-48">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <input
              className="block w-full pl-10 pr-3 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="Location"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            />
          </div>
          <button
            className="w-full sm:w-auto px-4 py-2 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm text-gray-600 mt-3">
        <span className="whitespace-nowrap">Filter by specialty:</span>
      </div>
      <SpecialtyFilters />
    </div>
  );
};

function SpecialtyFilters() {
  const specialties = [
    "Cardiology",
    "Neurology",
    "Pediatrics",
    "Orthopedics",
    "Oncology",
    "Gynecology",
  ];

  const scrollLeft = () => {
    document.getElementById("specialties-container")?.scrollBy({ left: -120 });
  };

  const scrollRight = () => {
    document.getElementById("specialties-container")?.scrollBy({ left: 120 });
  };

  return (
    <div className="mt-2 flex items-center gap-1">
      <button
        className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100"
        onClick={scrollLeft}
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <div
        id="specialties-container"
        className="flex flex-1 gap-1 overflow-x-auto scrollbar-none"
      >
        {specialties.map((s) => (
          <button
            key={s}
            className="flex-shrink-0 rounded-full bg-gray-100 hover:bg-blue-100 hover:text-blue-700 px-3 py-1 text-xs text-gray-700 transition-colors"
            onClick={() => {}}
          >
            {s}
          </button>
        ))}
      </div>
      <button
        className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100"
        onClick={scrollRight}
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
}

export default HospitalSearch;
