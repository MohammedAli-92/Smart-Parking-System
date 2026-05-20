import { useEffect, useState } from "react";
import axios from "axios";

export default function SlotGrid() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/slots")
      .then(res => {
        setSlots(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const getColor = (status) => {
    if (status === "Available") return "bg-green-500";
    if (status === "Occupied") return "bg-red-500";
    if (status === "Reserved") return "bg-yellow-500";
    return "bg-gray-500";
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Parking Slots</h2>
      <p className="text-gray-400 mb-6">Live slot availability</p>

      {/* Legend */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500"></div>
          <span className="text-sm text-gray-300">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500"></div>
          <span className="text-sm text-gray-300">Occupied</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-500"></div>
          <span className="text-sm text-gray-300">Reserved</span>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading slots...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {slots.map(slot => (
            <div
              key={slot.Slot_ID}
              className={`${getColor(slot.Status)} rounded-xl p-4 text-center shadow-lg`}
            >
              <div className="text-2xl mb-1">🚗</div>
              <div className="font-bold text-white text-lg">{slot.Slot_No}</div>
              <div className="text-xs text-white/80 mt-1">{slot.Slot_Type}</div>
              <div className="text-xs text-white font-medium mt-2 bg-black/20 rounded-full px-2 py-0.5">
                {slot.Status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}