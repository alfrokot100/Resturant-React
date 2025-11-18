// src/components/StepProgress.jsx
export default function StepProgress({ currentStep }) {
  const steps = ["Datum & Tid", "Meny", "Uppgifter", "Bekräftelse"];

  return (
    <div className="flex justify-center mb-8">
      {steps.map((label, index) => {
        const step = index + 1;
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div key={index} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                isCompleted
                  ? "bg-green-500"
                  : isActive
                  ? "bg-blue-600"
                  : "bg-gray-300"
              }`}
            >
              {step}
            </div>
            <span className="mx-2 text-sm font-medium">{label}</span>
            {index < steps.length - 1 && (
              <div className="w-10 h-[2px] bg-gray-300"></div>
            )}
          </div>
        );
      })}
    </div>
  );
}
