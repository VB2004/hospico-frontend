import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import defaultHospitalImage from "../assets/images/default-hospital.jpeg";
import defaultDoctorImage from "../assets/images/default-doctor.jpeg";
import { apiRequest } from "../api";

interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experience: string;
  biography: string;
  imageUrl?: string;
}

interface Hospital {
  id: string;
  name: string;
  address: string;
  city: string;
  phone?: string;
  specializations: string[];
  imageUrl?: string;
  doctors: Doctor[];
}

const HospitalProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const handleBookAppointment = (doctorId: string) => {
    navigate(`/book-appointment/${doctorId}/${id}`);
  };

  const [hospital, setHospital] = useState<Hospital | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClinic = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await apiRequest<Hospital>(
          `http://localhost:8080/api/clinics/id?id=${id}`,
          "GET"
        );
        setHospital(data);
      } catch (err) {
        setError((err as Error)?.message || "Failed to load clinic details");
      } finally {
        setLoading(false);
      }
    };

    fetchClinic();
  }, [id]);

  if (loading) {
    return <p>Loading hospital details...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!hospital) {
    return <p>Hospital not found.</p>;
  }

  return (
  <div className="max-w-6xl mx-auto px-4 py-8">
    {/* Header Card */}
    <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-10">
      <img
        src={hospital.imageUrl || defaultHospitalImage}
        alt={hospital.name}
        className="w-full h-72 object-cover"
      />

      <div className="p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">{hospital.name}</h1>

        <div className="flex items-start gap-2 text-gray-700 mb-4">
          <span className="text-red-500 text-xl">📍</span>
          <p className="leading-tight">
            {hospital.address}, {hospital.city}
          </p>
        </div>

        {hospital.phone && (
          <div className="flex items-center gap-2 text-gray-700 mb-4">
            <span className="text-blue-600 text-xl">📞</span>
            <p>{hospital.phone}</p>
          </div>
        )}

        {/* Specializations */}
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Specializations
        </h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {hospital.specializations.map((spec) => (
            <span
              key={spec}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
    </div>

{/* Doctors Section */}
<h2 className="text-2xl font-bold text-gray-900 mb-6">Doctors</h2>

<div className="flex flex-col gap-6">
  {hospital.doctors.map((doctor) => (
    <div
      key={doctor.id}
      className="bg-white shadow-md rounded-2xl p-6 border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start justify-between hover:shadow-lg transition"
    >
      {/* LEFT SIDE: Buttons */}
      <div className="flex flex-col gap-3 w-full sm:w-40 mb-4 sm:mb-0">
        <button
          onClick={() => handleBookAppointment(doctor.id)}
          className="border border-purple-400 text-purple-600 rounded-full py-2 w-full hover:bg-purple-50 transition"
        >
          Book Appointment
        </button>
      </div>

      {/* MIDDLE SECTION */}
      <div className="flex-1 px-4">
        <div className="flex gap-6 text-sm text-gray-600 mb-2 border-b pb-2">
          <span className="font-semibold text-purple-600 border-b-2 border-purple-400 pb-1">
            Info
          </span>
        </div>

        <p className="text-gray-700 text-sm mb-1">Day time OPD</p>
        <p className="text-gray-800 font-medium mb-4">MON - SAT • 09:00 AM - 04:00 PM</p>

        <p className="text-gray-900 font-semibold text-lg mb-1">{doctor.name}</p>
        <p className="text-gray-700 text-sm mb-1">{doctor.qualification}</p>
        <p className="text-gray-800 text-sm font-medium mb-2">{doctor.specialization}</p>

        <p className="text-gray-600 text-sm line-clamp-3 mb-3">{doctor.biography}</p>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="text-red-500 text-xl">📍</span>
          <span>{hospital.city}</span>
          <span className="ml-4">Exp {doctor.experience}</span>
        </div>
      </div>

      {/* RIGHT SIDE: Avatar */}
      <div className="flex-shrink-0">
        <img
          src={doctor.imageUrl || defaultDoctorImage}
          alt={doctor.name}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-md border"
        />
      </div>
    </div>
  ))}
</div>


  </div>
);

};

export default HospitalProfile;