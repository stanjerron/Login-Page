import img1 from '../../image/google.svg'
import img2 from '../../image/gmail-02.png'
import img3 from '../../image/github.png'
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/loginSlice";
import { useState } from "react";
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const handleSubmit = (e) => {
  e.preventDefault();
  dispatch(loginSuccess({ email, password })); // store in redux
  navigate("/profilepage");
};
return (
<div className="min-h-screen w-full bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800 flex items-center justify-center p-8 font-serif">
  <div className="grid gap-x-20 rounded-xl bg-white/80 p-8 shadow-2xl md:grid-cols-2 sm:grid-cols-1  ">
   <div className="text-left p-4">
       <form onSubmit={handleSubmit}>
        <h2 className="text-5xl capitalized font-bold text-center">Login</h2>
        <div className="mt-10">
          <label className="text-xl" >Email:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required
          className="w-full border-0 border-b-2 border-gray-400 focus:outline-none focus:border-blue-500 p-2  text-black "/>
        </div>
        <div className="mt-7">
          <label className="text-xl">Password:</label>
          <input 
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full border-0 border-b-2 border-gray-400 focus:outline-none focus:border-blue-500 p-2 text-black"
            />
        </div>
        <div className="flex mt-15 gap-x-20 justify-center items-center">
          <button type="submit" className="bg-pink-700 px-4 py-2 rounded-2xl text-white transition hover:bg-red-700 cursor-pointer ">Login</button>
          <button type="submit" className="bg-pink-700 px-4 py-2 rounded-2xl text-white transition hover:bg-red-700 cursor-pointer" onClick={() => navigate("/signup")}>Sign Up</button>
        </div>
        <div className='flex justify-between mt-7'>
          <div className='flex gap-x-1'>
        <input type="checkbox"/>
        <label className='text-gray-500'>Remember Me</label>
        </div>
        <p className='text-gray-500 transition cursor-pointer hover:text-gray-700'onClick={() => navigate("/Reset")}>Forget Password?</p>
        </div>
      </form>
    </div>
{/* google section */}
     <div className="mt-10 justify-center items-center p-8 font-bold text-xl  sm:p-0">
      <div className='flex items-center gap-x-4 py-5 justify-center'>
       <img src={img1} alt="google logo" className='w-15 h-12 rounded-full'/>
        <h1 className='text-shadow-cyan-50'><a href="https://www.google.com/">Continue With Google</a></h1>
      </div>
      <div className='flex items-center gap-x-4 py-5 justify-center'>
       <img src={img2} alt="google logo" className='w-15 h-10 '/>
        <h1 className='text-shadow-cyan-50'><a href="">Continue With Gmail</a></h1>
      </div>
      <div className='flex items-center gap-x-4 py-5 justify-center'>
       <img src={img3} alt="google logo" className='w-15 h-12 rounded-full'/>
        <h1 className='text-shadow-cyan-50'><a href="https://github.com/MuthuPandi-1963">Continue With GitHub</a></h1>
      </div>
    </div>

   </div>
</div>
  );
};

export default Login;

