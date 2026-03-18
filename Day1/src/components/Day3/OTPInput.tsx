import { useState, useRef, useEffect } from "react";

const OTPInput = ({ otplength = 6 }) => {
  const [otp, setOtp] = useState(new Array(otplength).fill(""));
  const inputRef = useRef([]);

  const handleOnChange = (e, idx) => {
    const value = e.target.value;

    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);

    if (value && idx + 1 < otp.length) {
      inputRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (e, idx) => {
    const key = e.key;

    if (key === "ArrowRight" && idx + 1 < otp.length) {
      inputRef.current[idx + 1]?.focus();
    }

    if (key === "ArrowLeft" && idx > 0) {
      inputRef.current[idx - 1]?.focus();
    }

    if (key === "Backspace" && !otp[idx] && idx > 0) {
      inputRef.current[idx - 1]?.focus();
    }
  };

  useEffect(() => {
    inputRef.current[0].focus();
  }, []);

  return (
    <div className="container">
      {otp.map((value, idx) => {
        return (
          <input
            ref={(el) => (inputRef.current[idx] = el)}
            key={idx}
            value={value}
            maxLength={1}
            className="w-8 h-8 border"
            onChange={(e) => handleOnChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          />
        );
      })}
    </div>
  );
};

export default OTPInput;
