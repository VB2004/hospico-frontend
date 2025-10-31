import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HospitalSearch from "../components/HospitalSearch";
import ProtectedRoute from "../components/ProtectedRoute";
import { apiRequest } from "../api";
import defaultHospitalImage from "../assets/images/default-hospital.jpeg";

interface Hospital {
  id: string;
  clinicId?: string; // Temporary property for mapping
  name: string;
  city?: string;
  specialties?: string[];
  specializations?: string[]; // Temporary property for mapping
  rating?: number;
  distance?: string;
  imageUrl?: string; // Added property for hospital image URL
  imageurl?: string; // Added property for mapping fetched data
}

const FindHospitals = () => {
  const navigate = useNavigate();

  // Parse URL params on mount
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Vijayawada");

  // Data states
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setQuery(urlParams.get("q") || "");
    setLocation(urlParams.get("loc") || "Vijayawada");
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchHospitals = async () => {
      setLoading(true);
      setError(null);
      try {
        // Call the backend clinics endpoint. We use the absolute URL to ensure it hits port 8080.
        const data = await apiRequest<Hospital[]>(
          "http://localhost:8080/api/clinics",
          "GET"
        );

        if (!cancelled) {
          const transformedData = (data || []).map((hospital) => ({
            ...hospital,
            id: hospital.clinicId ? hospital.clinicId.toString() : "unknown", // Ensure `id` is always a string
            specialties: hospital.specializations, // Map `specializations` to `specialties`
            imageUrl: hospital.imageurl, // Map `imageurl` to `imageUrl`
          }));
          setHospitals(transformedData);
        }
      } catch (err) {
        if (!cancelled) {
          setError((err as Error)?.message || "Failed to load hospitals");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchHospitals();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    console.log("Fetched hospitals:", hospitals);
  }, [hospitals]);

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
              Hospitals{location ? ` in ${location}` : ""}
              {query && (
                <span className="text-gray-600 font-normal"> {" "}for "{query}"</span>
              )}
            </h2>

            {loading ? (
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-gray-600">Loading hospitals…</p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-red-600">{error}</p>
              </div>
            ) : filteredHospitals.length === 0 ? (
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-gray-600">No hospitals found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredHospitals.slice(0, 3).map((hospital) => (
                  <div
                    key={hospital.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col cursor-pointer"
                    onClick={() => navigate(`/find-hospital/${hospital.id}`)}
                  >
                    <img
                      src={hospital.imageUrl || defaultHospitalImage}
                      alt={hospital.name}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {hospital.name}
                    </h3>
                    <div className="text-sm text-gray-600 mb-3">
                      {hospital.city && <p>📍 {hospital.city}</p>}
                      <p>{hospital.distance ?? "—"}</p>
                      <p>⭐ {hospital.rating ?? "—"}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(hospital.specialties || []).map((specialty) => (
                        <span
                          key={specialty}
                          className="rounded-full bg-blue-100 text-blue-700 px-2 py-1 text-xs font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                    <button className="mt-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium text-sm transition-colors">
                      Book Appointment
                    </button>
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
