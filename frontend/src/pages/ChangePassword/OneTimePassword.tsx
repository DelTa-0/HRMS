import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import http from "../../api/http";
import { toast } from "react-toastify";
import Toaster from "../../components/Toaster";

const OneTimePassword = () => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (value: string, index: number): void => {
    const digit = value.replace(/[^0-9]/g, "");
    if (!digit) return;

    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ): void => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      setError("Please enter complete 6-digit OTP");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const companyEmail = localStorage.getItem("companyEmail");

      const res = await http.post(
        "/users/change-password/otp",
        { otp: finalOtp, companyEmail },
        {
          withCredentials: true,
        },
      );

      toast.success("OTP verified successfully");
      navigate("/change-password/new-password");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <Toaster />
      <h2 className="text-blue-600">kotuko</h2>
      <p className="text-sm text-slate-600">
        Enter the 6-digit OTP sent to your email
      </p>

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
              className="w-10 h-10 bg-transparent text-center text-lg border border-slate-200 rounded-md focus:outline-none focus:border-slate-400"
            />
          </React.Fragment>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 px-6 py-2 bg-slate-700 text-black bg-blue-400 rounded-md hover:bg-slate-800 transition"
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>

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
