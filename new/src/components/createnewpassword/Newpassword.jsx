import { useState } from "react";
import { useNavigate } from "react-router-dom";
import lock from "../../image/lock.svg";
import img from "../../image/back.svg";
import { Eye, EyeOff } from "lucide-react";

const NewPassword = () => {
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [message, setMessage] = useState("");
  const oldPassword = "12345";
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPass || !confirmPass) {
      setMessage("Please fill all fields!");
      return;
    }
    if (newPass === oldPassword) {
      setMessage("New password cannot be same as old password!");
      return;
    }
    if (newPass !== confirmPass) {
      setMessage("Passwords do not match!");
      return;
    }
    setMessage("✅ Password successfully created!");
    console.log("Password updated:", newPass);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-purple-600 via-pink-400 to-orange-400 font-serif">
      <div className="bg-white/90 p-8 rounded-2xl shadow-2xl w-96">
       
        <div className="flex items-center gap-x-3 mb-5">
          <img
            src={img}
            alt="back"
            className="w-6 h-6 p-1 cursor-pointer rounded-full border bg-gray-200 hover:bg-gray-300"
            onClick={() => navigate("/")}
          />
          <h2 className="text-2xl font-bold text-purple-700 text-center flex-1">
            Set New Password
          </h2>
        </div>

        {/* Icon */}
        <div className="flex justify-center items-center">
          <div className="flex justify-center items-center mt-5 p-10 shadow-xl bg-gradient-to-b from-purple-500 via-pink-300 to-orange-400 rounded-full">
            <img src={lock} alt="lock" width={100} height={100} />
          </div>
        </div>

        {/* Info */}
        <h6 className="mt-5 text-gray-700 text-center text-sm">
          Your new password must be different from previously used password.
        </h6>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {/* New Password */}
          <div className="relative">
            <input
              type={showNewPass ? "text" : "password"}
              placeholder="Enter New Password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="button"
              onClick={() => setShowNewPass(!showNewPass)}
              className="absolute right-3 top-2.5 text-gray-600 hover:text-purple-600"
            >
              {showNewPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showConfirmPass ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPass(!showConfirmPass)}
              className="absolute right-3 top-2.5 text-gray-600 hover:text-purple-600"
            >
              {showConfirmPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Message */}
          {message && (
            <p
              className={`text-sm text-center mt-2 ${
                message.includes("✅") ? "text-green-600" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}

          {/* Button */}
          <div className="flex justify-center items-center">
            <button
              type="submit"
              className="bg-purple-600 text-white py-2 px-6 rounded-lg shadow-md hover:bg-purple-800 transition"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPassword;
