import { useState } from "react";
const stepData = [
  {
    title: "Personal Info",
  },
  {
    title: "Account Info",
  },
  {
    title: "Payment Info",
  },
  {
    title: "Confirmation",
  },
];

export default function Stepper({ totalSteps = 4 }) {
  const [step, setStep] = useState(0);
  function onNext() {
    setStep((prev) => prev + 1);
  }
  function onBack() {
    setStep((prev) => prev - 1);
  }

  return (
    <div className="w-[100dvw] h-[600px] flex gap-10 items-center">
      <div className="">
        {new Array(totalSteps).fill(null).map((currentStep, idx) => {
          return (
            <div key={idx} className="flex justify-start items-start gap-2">
              <div className="flex flex-col justify-center items-center">
                <div
                  className={`w-10 h-10 rounded-full p-2 ${
                    idx <= step ? "bg-blue-400" : "bg-gray-500"
                  }`}
                >
                  {idx + 1}
                </div>

                {idx < totalSteps - 1 && (
                  <div
                    className={`h-10 w-[5px] ${
                      idx < step ? "bg-blue-400" : "bg-gray-500"
                    }`}
                  />
                )}
              </div>
              <p className="mt-3">{stepData[idx].title}</p>
            </div>
          );
        })}
      </div>
      <div className="">
        {/* Personal Info */}
        {step == 0 && (
          <div className="flex gap-2 items-center">
            <p>Enter your personal info</p>
            <button onClick={onNext}>Next</button>
          </div>
        )}
        {/* Account Info */}
        {step == 1 && (
          <div className="flex gap-2 items-center">
            <p>Account Info</p>
            <button onClick={onBack}>Back</button>
            <button onClick={onNext}>Next</button>
          </div>
        )}
        {/* Payment Info */}
        {step == 2 && (
          <div className="flex gap-2 items-center">
            <p>Payment info</p>
            <button onClick={onBack}>Back</button>
            <button onClick={onNext}>Next</button>
          </div>
        )}
        {/* Confirmation Info */}
        {step == 3 && (
          <div className="flex gap-2 items-center">
            <p>Confirmation</p>
            <button onClick={onBack}>Back</button>
            <button>Submit</button>
          </div>
        )}
      </div>
    </div>
  );
}
