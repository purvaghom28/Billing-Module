import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PatientDetailsForm from "./PatientDetailsForm";
import ServicesTable from "./ServicesTable";

export default function BillingPage() {
  const [patient, setPatient] = useState({
    name: "",
    contact: "",
    gender: "",
    age: "",
    doctorName: "",
  });

  const [services, setServices] = useState([]);
  const navigate = useNavigate();
const [appointmentId, setAppointmentId] = useState("");

  const handleGenerateBill = async () => {
  if (!patient.name || services.length === 0) {
    alert("Please fill patient details and add at least one service!");
    return;
  }

  const totalAmount = services.reduce((sum, s) => sum + parseFloat(s.price || 0), 0);

  try {
    await fetch("http://localhost:5000/api/billing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...patient, services, totalAmount }),
    });
  } catch (error) {
    console.error("Error saving bill:", error);
  }

  navigate("/final-bill", { state: { patient, services, totalAmount } });
};

const fetchPatientDetails = async () => {
  if (!appointmentId) {
    alert("Please enter appointment ID");
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/billing/appointment/${appointmentId}`);
    const data = await res.json();

    if (res.ok) {
      setPatient({
        name: data.patient.name,
        contact: data.patient.contact,
        gender: data.patient.gender,
        age: data.patient.age,
        doctorName: data.doctorName,
      });
    } else {
      alert(data.message || "No data found");
    }
  } catch (err) {
    console.error(err);
    alert("Failed to fetch billing info");
  }
};


  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-[850px] mx-auto">
      <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
        🏥 Hospital Billing Module
      </h1>

<div className="flex gap-3 mb-4">
  <input
    type="text"
    value={appointmentId}
    onChange={(e) => setAppointmentId(e.target.value)}
    placeholder="Enter Appointment ID"
    className="border border-blue-300 rounded-lg p-2 flex-grow"
  />
  <button
    onClick={fetchPatientDetails}
    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
  >
    Fetch Details
  </button>
</div>

      <PatientDetailsForm patient={patient} setPatient={setPatient} />
      <ServicesTable services={services} setServices={setServices} />

      <div className="mt-6 text-right">
        <button
          onClick={handleGenerateBill}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow"
        >
          Generate Bill
        </button>
      </div>
    </div>
  );
}
