import { useEffect, useState } from "react";
import HospitalSearch from "../components/HospitalSearch";
import ProtectedRoute from "../components/ProtectedRoute";

interface Hospital {
  id: string;
  name: string;
  city: string;
  specialties: string[];
  rating: number;
  distance: string;
}

const FindHospitals = () => {
  // Parse URL params on mount
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Vijayawada");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setQuery(urlParams.get("q") || "");
    setLocation(urlParams.get("loc") || "Vijayawada");
  }, []);

  // Mock hospital data
  const hospitals: Hospital[] = [
    {
      id: "1",
      name: "Apollo Hospitals",
      city: location,
      specialties: ["Cardiology", "Orthopedics", "Neurology"],
      rating: 4.5,
      distance: "2.1 km",
    },
    {
      id: "2",
      name: "CARE Hospitals",
      city: location,
      specialties: ["Neurology", "Pediatrics", "Oncology"],
      rating: 4.3,
      distance: "3.5 km",
    },
    {
      id: "3",
      name: "KIMS Hospitals",
      city: location,
      specialties: ["Oncology", "Gynecology", "Cardiology"],
      rating: 4.1,
      distance: "1.8 km",
    },
  ];

  // Filter hospitals based on search query
  const filteredHospitals = hospitals.filter((hospital) =>
    hospital.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="min-h-[calc(100vh-64px)] bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
          <HospitalSearch />

          {/* Results */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
              Hospitals in {location}
              {query && (
                <span className="text-gray-600 font-normal">
                  {" "}
                  for "{query}"
                </span>
              )}
            </h2>

            {filteredHospitals.length === 0 ? (
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-gray-600">
                  No hospitals found matching your search.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:gap-6">
                {filteredHospitals.map((hospital) => (
                  <div
                    key={hospital.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {hospital.name}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1">
                            📍 {hospital.city}
                          </span>
                          <span>{hospital.distance}</span>
                          <span className="flex items-center gap-1">
                            ⭐ {hospital.rating}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {hospital.specialties.map((specialty) => (
                            <span
                              key={specialty}
                              className="rounded-full bg-blue-100 text-blue-700 px-2 py-1 text-xs font-medium"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 sm:mt-0 sm:ml-4">
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium text-sm transition-colors">
                          Book Appointment
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default FindHospitals;
