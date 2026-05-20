import { useState } from "react";
import SlotGrid from "./components/SlotGrid";
import Bookings from "./components/Bookings";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [page, setPage] = useState("slots");

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🅿️</span>
          <span className="text-xl font-bold text-white">SmartPark</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPage("slots")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              page === "slots"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            🚗 Slots
          </button>
          <button
            onClick={() => setPage("bookings")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              page === "bookings"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📋 Bookings
          </button>
          <button
            onClick={() => setPage("admin")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              page === "admin"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📊 Admin
          </button>
        </div>
      </nav>

      {/* Pages */}
      <div className="p-6">
        {page === "slots" && <SlotGrid />}
        {page === "bookings" && <Bookings />}
        {page === "admin" && <AdminDashboard />}
      </div>
    </div>
  );
}