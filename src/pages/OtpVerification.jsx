import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const OtpVerification = () => {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState(""); // user’s email (optional, if backend requires)

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put("http://localhost:5000/api/user/verify-forgot-password-otp", {
        email,
        otp,
      });

      if (res.data.success) {
        toast.success("OTP Verified Successfully!");
        navigate("/reset-password"); // ✅ redirect to reset password page
      } else {
        toast.error(res.data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        "Backend error: " + (error.response?.data?.message || error.message)
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Verify OTP
        </h2>

        {/* Email Input (optional, if backend needs email + otp) */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
          />
        </div>

        {/* OTP Input */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            OTP Code
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            placeholder="Enter OTP"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-700"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default OtpVerification;
