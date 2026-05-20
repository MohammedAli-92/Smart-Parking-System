import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/admin/stats")
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const cards = stats ? [
    { label: "Total Slots", value: stats.Total_Slots, icon: "🅿️", color: "bg-blue-500/20 border-blue-500/30" },
    { label: "Available", value: stats.Available, icon: "✅", color: "bg-green-500/20 border-green-500/30" },
    { label: "Occupied", value: stats.Occupied, icon: "🚗", color: "bg-red-500/20 border-red-500/30" },
    { label: "Total Bookings", value: stats.Total_Bookings, icon: "📋", color: "bg-purple-500/20 border-purple-500/30" },
    { label: "Revenue", value: `₹${stats.Revenue || 0}`, icon: "💰", color: "bg-yellow-500/20 border-yellow-500/30" },
  ] : [];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Admin Dashboard</h2>
      <p className="text-gray-400 mb-6">Parking system overview</p>

      {loading ? (
        <p className="text-gray-400">Loading stats...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cards.map((card, i) => (
            <div
              key={i}
              className={`${card.color} border rounded-xl p-5 text-center`}
            >
              <div className="text-3xl mb-2">{card.icon}</div>
              <div className="text-2xl font-bold text-white">{card.value}</div>
              <div className="text-sm text-gray-400 mt-1">{card.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}