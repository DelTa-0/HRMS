import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

const OneTimePassword = () => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  interface OtpInputChangeEvent {
    value: string;
    index: number;
  }

  const handleChange = (value: string, index: number): void => {
    const digit = value.replace(/[^0-9]/g, "");
    if (!digit) return;

    const newOtp: string[] = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  interface KeyboardEvent {
    key: string;
  }

  const handleBackspace = (e: KeyboardEvent, index: number): void => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <p className="text-sm text-slate-600">Enter the 6-digit OTP sent to </p>

      <div className="flex items-center space-x-2">
        {otp.map((digit, index) => (
          <React.Fragment key={index}>
            {index === 3 && (
              <span className="text-2xl mx-2 text-slate-700">-</span>
            )}

            <input
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleBackspace(e, index)}
              className="w-10 h-10 bg-transparent text-center placeholder:text-slate-400 text-slate-700 text-lg border border-slate-200 rounded-md transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
            />
          </React.Fragment>
        ))}
      </div>

      <p className="text-xs text-slate-400 mt-4">
        Did not receive the code?{" "}
        <Link to={"/change-password"} className="font-bold cursor-pointer">
          Resend
        </Link>
      </p>
    </div>
  );
};

export default OneTimePassword;
