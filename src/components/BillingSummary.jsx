import React from "react";

export default function BillingSummary({ patient, services, total }) {
  // Get today's date
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mt-6 bg-blue-50 border border-blue-300 rounded-lg p-6 shadow-lg">
      {/* Hospital Header */}
      <div className="text-center mb-6 border-b border-blue-300 pb-3">
        <h1 className="text-2xl font-bold text-blue-800 uppercase">
          CityCare Multispeciality Hospital
        </h1>
        <p className="text-blue-700">
          Near MG Road, Pune – 411001 | Contact: +91 98765 43210 | Email: info@citycarehospital.in
        </p>
      </div>

      {/* Bill Heading */}
      <h2 className="text-xl font-semibold text-blue-700 text-center mb-4 underline">
        Patient Billing Summary
      </h2>

      {/* Patient Details */}
      <div className="mb-4 grid grid-cols-2 gap-4">
        <p>
          <b>Patient Name:</b> {patient.name || "—"}
        </p>
        <p>
          <b>Contact:</b> {patient.contact || "—"}
        </p>
        <p>
          <b>Gender:</b> {patient.gender || "—"}
        </p>
        <p>
          <b>Age:</b> {patient.age || "—"}
        </p>
        <p>
          <b>Doctor Name:</b> {patient.doctorName || "—"}
        </p>
        <p>
          <b>Date:</b> {today}
        </p>
      </div>

      {/* Services Table */}
      <table className="w-full border border-blue-300 mb-4">
        <thead className="bg-blue-200">
          <tr>
            <th className="border p-2 text-left">Service</th>
            <th className="border p-2 text-right">Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s, i) => (
            <tr key={i}>
              <td className="border p-2">{s.name}</td>
              <td className="border p-2 text-right">{s.price}</td>
            </tr>
          ))}

          {/* Total Row */}
          <tr className="bg-blue-100 font-semibold">
            <td className="border p-2 text-right">Total Amount:</td>
            <td className="border p-2 text-right text-blue-800">₹{total}</td>
          </tr>
        </tbody>
      </table>

      {/* Payment Buttons */}
      <div className="mt-5 flex justify-center gap-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow">
          Pay Online
        </button>
        <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg shadow">
          Pay Cash
        </button>
      </div>
    </div>
  );
}
