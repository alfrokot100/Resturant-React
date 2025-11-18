import { useEffect, useState } from "react";
import { API } from "../api";

export default function MenuList({ nextStep, prevStep }) {
  //State-variabler 
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.getMenuItems() //Hämtar ut menu från backend
      .then((data) => setMenu(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Laddar meny...</p>;
  if (error) return <p className="text-red-500">Fel: {error}</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-center">Vår meny</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {menu.map((item) => ( //Visar varje maträtt i ett kort
          <div
            key={item.id}
            className="p-4 bg-white rounded-2xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-gray-600">{item.description}</p>
            <p className="font-bold mt-1">{item.price} kr</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-6"> 
        <button onClick={prevStep} className="bg-gray-400 text-white px-4 py-2 rounded">
          Tillbaka
        </button>
        <button onClick={nextStep} className="bg-blue-600 text-white px-4 py-2 rounded">
          Nästa
        </button>
      </div>
    </div>
  );
}
