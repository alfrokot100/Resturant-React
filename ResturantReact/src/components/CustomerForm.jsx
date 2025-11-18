

export default function CustomerForm({ bookingData, setBookingData, nextStep, prevStep }) {
  //Uppdaterar kundinformationen
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData({
      ...bookingData,
      customer: { ...bookingData.customer, [name]: value },
    });
  };

  const handleNext = () => nextStep();

  return (
    <div className="space-y-4">
      <label className="block">
        Namn:
        <input
          name="name"
          value={bookingData.customer.name}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />
      </label>
      <label className="block">
        E-post:
        <input
          name="email"
          value={bookingData.customer.email}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />
      </label>
      <label className="block">
        Telefon:
        <input
          name="phone"
          value={bookingData.customer.phone}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        />
      </label>

      <div className="flex justify-between mt-4">
        <button onClick={prevStep} className="bg-gray-400 text-white px-4 py-2 rounded">
          Tillbaka
        </button>
        <button onClick={handleNext} className="bg-blue-600 text-white px-4 py-2 rounded">
          Bekräfta
        </button>
      </div>
    </div>
  );
}
