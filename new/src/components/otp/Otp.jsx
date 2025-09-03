import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, verifyOtp } from "../../redux/otpSlice";

const OtpPage = () => {
  const [otp, setOtp] = useState(new Array(6).fill("")); // 6-digit OTP
  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const generatedOtp = useSelector((state) => state.otp.generatedOtp);
  const isVerified = useSelector((state) => state.otp.isVerified);
  const error = useSelector((state) => state.otp.error);
  const handleChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
        if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const handleGenerate = () => {
    dispatch(generateOtp());
  };
  const handleVerify = () => {
    const enteredOtp = otp.join("");
    dispatch(verifyOtp(enteredOtp));
  };
  useEffect(() => {
    if (generatedOtp) {
      alert(`Generated OTP: ${generatedOtp}`);
    }
  }, [generatedOtp]);
  useEffect(() => {
    if (isVerified) {
      alert("✅ OTP Verified Successfully!");
      setOtp(Array(6).fill("")); 
    } else if (error) {
      alert("❌ Invalid OTP. Try again.");
    }
  }, [isVerified, error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-600 via-pink-400 to-orange-400 font-serif">
      <div className="bg-white/90 shadow-2xl rounded-2xl p-10 w-96">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-4">
          OTP Verification
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Enter the 6-digit OTP sent to your email/phone
        </p>
        <div className="flex justify-between mb-8">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              ref={(el) => (inputRefs.current[index] = el)}
              className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={data}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>
        <button
          onClick={handleGenerate}
          className="w-full bg-gray-700 text-white py-2 rounded-lg font-medium shadow-md hover:bg-gray-900 transition mb-3"
        >
          Generate OTP
        </button>
        <button
          onClick={handleVerify}
          className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium shadow-md hover:bg-purple-800 transition"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
};

export default OtpPage;
