import { useState } from "react";
import { API } from "../api";

// Lagrar input värdena i local state
//Användaren kan då gå fram o tillbaka utan att data tappas
export default function SelectDate({ bookingData, setBookingData, nextStep }) {
  const [local, setLocal] = useState({
    date: bookingData.date,
    time: bookingData.time,
    guests: bookingData.guests,
  });

  // Hanterar api anropet
  const [availableTables, setAvailableTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //Hanterar ändringar i inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocal({ ...local, [name]: value });
  };

  // Hämtar lediga bord
   const fetchTables = async () => {
    try {
      setLoading(true);
      setError("");
      const tables = await API.getAvailableTables(local.date, local.time, local.guests);
      setAvailableTables(tables);
    } catch (err) {
      console.error(err);
      setError("Kunde inte hämta lediga bord.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTable = (tableId) => {
    setBookingData({ ...bookingData, ...local, tableId });
    nextStep();
  };

  return (
    <div className="space-y-5">
      <label className="block">
        <span className="font-medium text-gray-700"> Datum:</span>
        <input
          type="date"
          name="date"
          value={local.date}
          onChange={handleChange}
          className="mt-1 border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="font-medium text-gray-700"> Tid:</span>
        <input
          type="time"
          name="time"
          value={local.time}
          onChange={handleChange}
          className="mt-1 border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="font-medium text-gray-700"> Antal gäster:</span>
        <input
          type="number"
          name="guests"
          value={local.guests}
          onChange={handleChange}
          className="mt-1 border border-gray-300 p-2 rounded w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </label>

      <button
        onClick={fetchTables}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-4"
      >
        {loading ? "Hämtar bord..." : "Visa lediga bord"}
      </button>

      {error && <p className="text-red-500">{error}</p>}

      {availableTables.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">Lediga bord:</h3>
          <div className="grid grid-cols-2 gap-3">
            {availableTables.map((table) => (
              <button
                key={table.id}
                onClick={() => handleSelectTable(table.id)}
                className="p-3 border rounded-lg hover:bg-green-200 transition"
              >
                Bord #{table.number} ({table.capacity} platser)
              </button>
            ))}
          </div>
        </div>
      )}

      {availableTables.length === 0 && !loading && (
        <p className="text-gray-500 mt-2">Inga bord hittades ännu.</p>
      )}

    </div>
  );
}
