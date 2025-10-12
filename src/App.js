import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BillingPage from "./components/BillingPage";
import FinalBillPage from "./components/FinalBillPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-blue-100 flex justify-center items-start py-10">
        <Routes>
          <Route path="/" element={<BillingPage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/final-bill" element={<FinalBillPage />} />
        </Routes>
      </div>
    </Router>
  );
}
