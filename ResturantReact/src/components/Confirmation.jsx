import { CheckCircleIcon } from "@heroicons/react/24/solid";

export default function Confirmation() {
  const handleGoHome = () => {
    window.location.reload(); // Laddar om sidan för att börja om bokningsflödet
  };

  return (
    <div className="text-center space-y-6">
      {/* Checkmark animation / ikon */}
      <div className="flex justify-center">
        <CheckCircleIcon className="w-20 h-20 text-green-500 animate-bounce" />
      </div>

      {/* Bekräftelsetext */}
      <h2 className="text-3xl font-bold text-green-600">
        Tack för din bokning!
      </h2>
      <p className="text-gray-700 text-lg">
        Din bokning har registrerats och du kommer få en bekräftelse via e-post.
      </p>

      {/* Knappar */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
        <button
          onClick={handleGoHome}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
        >
          Till startsidan
        </button>
      </div>
    </div>
  );
}
