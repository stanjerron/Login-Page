import back from "../../image/back.svg";
import lock from "../../image/lock.svg";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { resetOtp } from "../../redux/otpSlice";
import { useState } from "react";

const Reset = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [Input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const generatedOtp = "123456"; // mock OTP
    dispatch(resetOtp());
    console.log("OTP sent:", generatedOtp);
    navigate("/otp");
  };

  return (
    <div className="font-serif flex justify-center items-start min-h-screen bg-gradient-to-r from-indigo-600 via-purple-400 to-pink-500">
      <div className="mt-20 mx-auto rounded-2xl items-center shadow-2xl bg-white/90 p-8 w-full max-w-md">
        <form onSubmit={handleSubmit}>
          {/* Header with back button */}
          <div className="flex items-center gap-x-4 mb-6">
            <button type="button" onClick={() => navigate("/")}>
              <img
                src={back}
                alt="back"
                className="w-7 h-7 p-1 rounded-full border bg-gray-300 hover:bg-gray-400 transition"
              />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">
              Forget Password
            </h1>
          </div>

          {/* Center lock image */}
          <div className="flex justify-center">
            <div className="flex justify-center items-center mt-5 p-8 bg-gradient-to-b from-indigo-600 via-purple-400 to-pink-500 rounded-full shadow-lg">
              <img src={lock} alt="lock" width={80} height={80} />
            </div>
          </div>

          {/* Info text */}
          <div className="mt-10 text-center">
            <h2 className="text-gray-700 text-base leading-relaxed">
              Please enter your email address or mobile number to receive a
              verification code.
            </h2>
          </div>

          {/* Input field */}
          <div className="mt-8">
            <label htmlFor="email" className="block text-gray-700 font-medium">
              Enter your Email / Mobile:
            </label>
            <input
              type="text"
              id="email"
              value={Input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="example@gmail.com / 9876543210"
              className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Button */}
          <div className="flex mt-10 items-center justify-center">
            <button
              type="submit"
              className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold shadow-md hover:bg-purple-800 transition"
            >
              Send OTP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Reset;
