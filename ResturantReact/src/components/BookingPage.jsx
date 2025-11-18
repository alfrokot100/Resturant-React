import { useState } from "react";
import StepProgress from "./StepProgress";
import SelectDate from "./SelectDate";
import MenuList from "./MenuList";
import CustomerForm from "./CustomerForm";
import Confirmation from "./Confirmation";
import { API } from "../api";

export default function BookingPage() {
  const [step, setStep] = useState(1); //Håller koll på vilken step man befinner sig i
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    guests: "",
    tableId_FK: null,
    customer: { name: "", email: "", phone: "" },
  });

  const nextStep = async () => {
    //  När sista steget (kundinfo) är klart → skapa bokningen
    if (step === 3) {
      console.log("Försöker skapa bokning:", bookingData);
      try {
        const result = await API.createBooking(bookingData); //Skicka bokningen till backend
        console.log("Bokning skapad:", result);

        setBookingData((prev) => ({ ...prev, serverResponse: result }));// Om bokningen lyckas
        setStep(4); // Gå till Confirmation

      } catch (err) {
        console.error("Fel vid bokning:", err);
        alert("Ett fel uppstod vid bokningen. Se konsolen för mer info.");
      }
    } else {
      setStep((s) => s + 1); //Låter användaren gå fram ett setg
    }
  };

  const prevStep = () => setStep((s) => s - 1); //Låter användaren gå tillbaka ett steg
  const goHome = () => setStep(1);

  return ( 
    <div className="max-w-3xl mx-auto p-6"> 
      <h1 className="text-3xl font-bold text-center mb-6">Boka bord</h1> 
      <StepProgress currentStep={step} />

      {step === 1 && (
        <SelectDate
          bookingData={bookingData}
          setBookingData={setBookingData}
          nextStep={nextStep}
        />
      )}

      {step === 2 && (
        <MenuList
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {step === 3 && (
        <CustomerForm
          bookingData={bookingData}
          setBookingData={setBookingData}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {step === 4 && (
        <Confirmation 
        prevStep={prevStep}
        goHome={goHome} 
        />
        )}
    </div>
  );
}
