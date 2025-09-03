import img1 from "../../image/google.svg";
import img2 from "../../image/gmail-02.png";
import img3 from "../../image/github.png";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/loginSlice";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // 👁️ icon use pannuren

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginSuccess({ email, password })); // store in redux
    navigate("/profilepage");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-800 flex items-center justify-center p-8 font-serif">
      <div className="grid gap-x-16 rounded-2xl bg-white/90 p-10 shadow-xl md:grid-cols-2 sm:grid-cols-1">
        {/* Login form */}
        <div className="text-left p-4">
          <form onSubmit={handleSubmit}>
            <h2 className="text-5xl font-bold text-center text-indigo-700">
              Login
            </h2>

            {/* Email */}
            <div className="mt-10">
              <label className="text-lg font-medium text-gray-700">Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full border-0 border-b-2 border-gray-400 focus:outline-none focus:border-indigo-500 p-2 text-black"
              />
            </div>

            {/* Password with toggle */}
            <div className="mt-7 relative">
              <label className="text-lg font-medium text-gray-700">
                Password:
              </label>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full border-0 border-b-2 border-gray-400 focus:outline-none focus:border-indigo-500 p-2 pr-10 text-black"
              />
              <button
                type="button"
                className="absolute right-2 bottom-2 text-gray-600 hover:text-indigo-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Buttons */}
            <div className="flex mt-12 gap-x-8 justify-center items-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-pink-600 to-red-500 px-6 py-2 rounded-2xl text-white font-semibold transition hover:from-pink-700 hover:to-red-600 shadow-md"
              >
                Login
              </button>
              <button
                type="button"
                className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-2 rounded-2xl text-white font-semibold transition hover:from-green-600 hover:to-emerald-700 shadow-md"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </button>
            </div>

            {/* Remember me + Forgot password */}
            <div className="flex justify-between mt-7 items-center">
              <div className="flex gap-x-2 items-center">
                <input type="checkbox" className="accent-indigo-600" />
                <label className="text-gray-600 text-sm">Remember Me</label>
              </div>
              <p
                className="text-indigo-600 text-sm font-medium cursor-pointer hover:underline"
                onClick={() => navigate("/Reset")}
              >
                Forget Password?
              </p>
            </div>
          </form>
        </div>

        {/* Right side - Social login with border box */}
        <div className="mt-10 flex flex-col justify-center items-center gap-y-6 sm:mt-6">
          <div className="w-full border rounded-xl p-4 shadow-sm hover:shadow-md flex items-center gap-x-4 cursor-pointer transition hover:border-indigo-500">
            <img src={img1} alt="google logo" className="w-10 h-10 rounded-full" />
            <h1 className="text-gray-700 font-medium">Continue with Google</h1>
          </div>

          <div className="w-full border rounded-xl p-4 shadow-sm hover:shadow-md flex items-center gap-x-4 cursor-pointer transition hover:border-indigo-500">
            <img src={img2} alt="gmail logo" className="w-10 h-10" />
            <h1 className="text-gray-700 font-medium">Continue with Gmail</h1>
          </div>

          <div className="w-full border rounded-xl p-4 shadow-sm hover:shadow-md flex items-center gap-x-4 cursor-pointer transition hover:border-indigo-500">
            <img src={img3} alt="github logo" className="w-10 h-10 rounded-full" />
            <h1 className="text-gray-700 font-medium">Continue with GitHub</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
