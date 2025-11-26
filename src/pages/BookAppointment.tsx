import { useState, useEffect } from "react";
import { useParams, useNavigate, data } from "react-router-dom";

export default function BookAppointment() {
  const { doctorId, clinicId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState<any>(null);
  const [clinic, setClinic] = useState<any>(null);
  const [isUserPatient, setIsUserPatient] = useState(true);

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
  });

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetchClinic();
    fetchDoctorFromClinic();
    fetchUser();
  }, []);

  // ✅ Correct API call for clinic
  const fetchClinic = async () => {
    const res = await fetch(
      `http://localhost:8080/api/clinics/id?id=${clinicId}`
    );

    if (!res.ok) return;

    const data = await res.json();
    setClinic(data);
  };

  // ✅ Doctor is inside clinic.doctors[] (your design)
  const fetchDoctorFromClinic = async () => {
    const res = await fetch(
      `http://localhost:8080/api/clinics/id?id=${clinicId}`
    );

    if (!res.ok) return;

    const data = await res.json();
    const dr = data.doctors.find((d: any) => String(d.id) === doctorId);
    setDoctor(dr);
  };

  // ✅ Correct user profile endpoint
  const [loggedInUserId, setLoggedInUserId] = useState(null);

const fetchUser = async () => {
  const res = await fetch("http://localhost:8080/api/auth/me", {
    credentials: "include",
  });

  if (!res.ok) return;

  const data = await res.json();

  setLoggedInUserId(data.id);   // <-- Save userId from backend

  setPatient({
    name: data.name || "",
    age: data.age || "",
    gender: data.gender || "",
    email: data.email || "",
    phone: data.phone || "",
  });
};

  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const handleBook = async () => {
    if (!loggedInUserId) {
    alert("User not logged in");
    return;
  }// Fallback to data from useParams or other source

    const appointmentPayload = {
      userId: Number(loggedInUserId),
      doctorId: Number(doctorId),
      clinicId: Number(clinicId),
      appointmentTime: `${date}T${time}`,
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      patientEmail: patient.email,
      patientPhone: patient.phone,
    };

    const res = await fetch("http://localhost:8080/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointmentPayload),
    });

    if (res.ok) {
      alert("🎉 Appointment request received! We will contact you soon.");
      navigate("/");
    } else {
      alert("❌ Failed to book appointment.");
    }
  };

  if (!doctor || !clinic) return <p>Loading details...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Book Appointment</h1>

      {/* Doctor Summary */}
      <div className="p-5 border rounded-xl shadow-sm bg-white mb-8">
        <h2 className="text-xl font-semibold">{doctor?.name}</h2>
        <p className="text-gray-600">{doctor?.specialization}</p>
        <p className="text-gray-700 mt-1">
          {clinic?.name} • {clinic?.city}
        </p>
      </div>

      {/* Patient Info */}
      <div className="bg-white p-5 rounded-xl shadow-sm mb-8">
        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={isUserPatient}
            onChange={() => setIsUserPatient(!isUserPatient)}
          />
          <span className="text-gray-800">Patient is the logged-in user</span>
        </label>

        {!isUserPatient && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              className="p-3 border rounded-lg"
              placeholder="Patient Name"
              name="name"
              value={patient.name}
              onChange={handlePatientChange}
            />
            <input
              className="p-3 border rounded-lg"
              placeholder="Age"
              name="age"
              value={patient.age}
              onChange={handlePatientChange}
            />
            <input
              className="p-3 border rounded-lg"
              placeholder="Gender"
              name="gender"
              value={patient.gender}
              onChange={handlePatientChange}
            />
            <input
              className="p-3 border rounded-lg"
              placeholder="Email"
              name="email"
              value={patient.email}
              onChange={handlePatientChange}
            />
            <input
              className="p-3 border rounded-lg"
              placeholder="Phone"
              name="phone"
              value={patient.phone}
              onChange={handlePatientChange}
            />
          </div>
        )}
      </div>

      {/* Date and Time */}
      <div className="bg-white p-5 rounded-xl shadow-sm mb-8">
        <h3 className="font-semibold mb-4 text-lg">Select Date & Time</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="date"
            className="p-3 border rounded-lg"
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            className="p-3 border rounded-lg"
            onChange={(e) => setTime(e.target.value)}
          >
            <option value="">Select Time</option>
            <option value="09:00:00">09:00 AM</option>
            <option value="10:00:00">10:00 AM</option>
            <option value="11:00:00">11:00 AM</option>
            <option value="12:00:00">12:00 PM</option>
            <option value="14:00:00">02:00 PM</option>
            <option value="15:00:00">03:00 PM</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleBook}
        className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-purple-700"
      >
        Book Appointment
      </button>
    </div>
  );
}
