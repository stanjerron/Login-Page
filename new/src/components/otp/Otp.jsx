import { useState, useRef, useEffect } from "react";   // ✅ add useEffect
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, verifyOtp } from "../../redux/otpSlice";

const OtpPage = () => {
  const [otp, setOtp] = useState(new Array(6).fill("")); // 6-digit OTP
  const inputRefs = useRef([]);
  const dispatch = useDispatch();

  // Redux state
  const generatedOtp = useSelector((state) => state.otp.generatedOtp);
  const isVerified = useSelector((state) => state.otp.isVerified);
  const error = useSelector((state) => state.otp.error);

  // Handle typing inside OTP inputs
  const handleChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // auto move to next input
      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  // Handle keyboard navigation (backspace to go back)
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

  // Show alert when OTP generated
  useEffect(() => {
    if (generatedOtp) {
      alert(`Generated OTP: ${generatedOtp}`);  // ✅ fixed template string
    }
  }, [generatedOtp]);

  // Show alert when verified
  useEffect(() => {
    if (isVerified) {
      alert("✅ OTP Verified Successfully!");
      setOtp(Array(6).fill("")); // reset inputs
    } else if (error) {
      alert("❌ Invalid OTP. Try again.");
    }
  }, [isVerified, error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800">
      <div className="bg-gray-100 shadow-xl rounded-2xl p-8 w-80">
        <h2 className="text-2xl font-bold text-center mb-4">OTP Verification</h2>
        <p className="text-gray-600 text-center mb-6">
          Enter the 6-digit OTP sent to your email/phone
        </p>

        {/* OTP inputs */}
        <div className="flex justify-between mb-6">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              ref={(el) => (inputRefs.current[index] = el)}
              className="w-10 h-12 text-center text-lg border border-gray-400 rounded focus:outline-blue-500"
              value={data}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>

        {/* Buttons */}
        <button
          onClick={handleGenerate}
          className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition mb-3"
        >
          Generate OTP
        </button>
        <button
          onClick={handleVerify}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
};

export default OtpPage;
