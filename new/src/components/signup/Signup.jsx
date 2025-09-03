import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { signupSuccess } from "../../redux/signupSlice";
import svg1 from "../../image/google.svg";
import { Eye, EyeOff } from "lucide-react"; // 👁️ password toggle icons

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    // Dispatch data to Redux
    dispatch(signupSuccess({ username, email, password }));

    // Show alert
    alert(`✅ User Registered:\n\nUsername: ${username}\nEmail: ${email}`);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-600 via-pink-400 to-orange-400 p-8 font-serif">
      <div className="mt-10 mx-auto p-10 rounded-2xl bg-white/90 shadow-2xl border border-gray-200 w-full max-w-3xl">
        <form onSubmit={handleSubmit}>
          <div className="grid gap-10 md:grid-cols-2 sm:grid-cols-1">
            {/* Left Side */}
            <div>
              <h1 className="text-4xl text-center font-bold uppercase text-indigo-800">
                Sign Up
              </h1>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your full name"
                className="w-full mt-6 border-b-2 border-gray-400 focus:outline-none focus:border-indigo-600 p-2"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your Email Address"
                className="w-full mt-6 border-b-2 border-gray-400 focus:outline-none focus:border-indigo-600 p-2"
              />

              {/* Password */}
              <div className="relative mt-6">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="w-full border-b-2 border-gray-400 focus:outline-none focus:border-indigo-600 p-2 pr-10"
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-gray-600 hover:text-indigo-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative mt-6">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Confirm your password"
                  className="w-full border-b-2 border-gray-400 focus:outline-none focus:border-indigo-600 p-2 pr-10"
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-gray-600 hover:text-indigo-600"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-col justify-center gap-6">
              <button
                type="submit"
                className="bg-indigo-600 py-2 rounded-2xl text-white font-semibold transition hover:bg-indigo-800 cursor-pointer"
              >
                Sign Up
              </button>
              <p className="text-gray-600 text-center">
                Already have an account?
              </p>
              <button
                type="button"
                className="bg-pink-600 py-2 rounded-2xl text-white font-semibold transition hover:bg-pink-800 cursor-pointer"
                onClick={() => navigate("/")}
              >
                Login
              </button>
              <p className="text-center text-lg font-semibold text-gray-700">or</p>
              <div className="flex items-center justify-center gap-x-3 border p-2 rounded-lg hover:bg-gray-100 transition">
                <img
                  src={svg1}
                  alt="google"
                  className="w-8 h-8 rounded-full"
                />
                <p className="text-gray-700 font-medium">Sign up with Google</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
