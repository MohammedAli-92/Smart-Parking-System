import { useEffect, useState } from "react";
import axios from "axios";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/bookings")
      .then(res => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    if (status === "Active") return "bg-green-500/20 text-green-400";
    if (status === "Completed") return "bg-blue-500/20 text-blue-400";
    if (status === "Cancelled") return "bg-red-500/20 text-red-400";
    return "bg-gray-500/20 text-gray-400";
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Bookings</h2>
      <p className="text-gray-400 mb-6">All parking bookings</p>

      {loading ? (
        <p className="text-gray-400">Loading bookings...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-800 text-gray-400">
                <th className="px-4 py-3 text-left rounded-tl-lg">Booking ID</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Vehicle No</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Slot</th>
                <th className="px-4 py-3 text-left">Start Time</th>
                <th className="px-4 py-3 text-left rounded-tr-lg">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-800 hover:bg-gray-800/50 transition"
                >
                  <td className="px-4 py-3 font-mono text-blue-400">{b.Booking_ID}</td>
                  <td className="px-4 py-3">{b.Name}</td>
                  <td className="px-4 py-3 font-mono">{b.Vehicle_No}</td>
                  <td className="px-4 py-3">{b.Vehicle_Type}</td>
                  <td className="px-4 py-3 font-bold">{b.Slot_No}</td>
                  <td className="px-4 py-3 text-gray-400">
                    {new Date(b.Start_Time).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(b.Status)}`}>
                      {b.Status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}