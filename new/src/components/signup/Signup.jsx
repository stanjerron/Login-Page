import svg1 from '../../image/google.svg'
import {useState} from 'react'
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { signupSuccess } from "../../redux/signupSlice";
const Signup = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const handleSubmit = (e) => {
  e.preventDefault();
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // Dispatch data to Redux
  dispatch(signupSuccess({ username, email, password }));

  // Get updated data from Redux and show as alert
  const storedUser = { username, email, password };
  alert(`✅ User Registered:\n\nUsername: ${storedUser.username}\nEmail: ${storedUser.email}`);
};
  return (
    <div className='min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800 p-8 font-serif'>
        <div className='mt-20 mx-auto  p-8 rounded-xl bg-blue-300 border-3 shadow-2xl/50 border-white/55 '>
        <form onSubmit={handleSubmit}>
            <div className='grid gap-x-15 p-8 md:grid-cols-2 sm:grid-cols-1'>
                <div className='grid'>
                    <h1 className='text-4xl text-center font-bold uppercase text-yellow-800 '>Signup</h1>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required placeholder='Enter your full name' className='lowercase  mt-8 border-b-1 border-gray-400 focus:outline-none focus:border-blue-800'/>
                    <input type="email" value={email} onChange={(e) =>setEmail(e.target.value)} required placeholder='Enter your Email Adress' className='lowercase  mt-8 border-b-1 border-gray-400 focus:outline-none focus:border-blue-800'/>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder='Enter your password'  className='lowercase  mt-8 border-b-1 border-gray-400 focus:outline-none focus:border-blue-800'/>
                    <input type="password" value={confirmPassword} onChange={(e) =>setConfirmPassword(e.target.value)} required placeholder='Enter your confirm password' className='lowercase  mt-8 border-b-1 border-gray-400 focus:outline-none focus:border-blue-800'/>
                </div>
 {/* next div in sign */}
                <div>
                <div className='grid justify-center items-start mt-5 gap-y-4'>
                    <button className='bg-black py-2 rounded-2xl  text-white px-10 transition hover:text-red-800 hover:bg-gray-200 cursor-pointer '>Signup</button>
                    <p> Already have an account? Login</p>
                    <div className='flex items-center justify-center'>
                    <button className='bg-blue-700 py-2 rounded-2xl text-white px-10 transition hover:bg-white hover:text-red-700 cursor-pointer' onClick={() => Navigate ("/")}>login</button>
                    </div>
                    <p className='text-center text-xl'>or</p>
                </div>
                <div className='flex items-center justify-center gap-x-4 mt-4'>
                    <img src={svg1} alt="google" className='w-8 h-8 rounded-full ' />
                    <p>Sign up with google</p>
                </div>
                </div>
            </div>
            </form>
        </div>

    </div>
  )
}
export default Signup;