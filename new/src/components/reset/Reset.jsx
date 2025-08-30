import back from '../../image/back.svg'
import lock from '../../image/lock.svg'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from "react-redux";
import { resetOtp } from "../../redux/otpSlice";
import { useState } from 'react'
const Reset = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [Input,setInput] = useState("");
  const handleSubmit = (e) => {
  e.preventDefault();
  const generatedOtp = "123456"; // mock OTP
  dispatch(resetOtp());
  console.log("OTP sent:", generatedOtp);
  navigate("/otp");
};
return (
    <div className="font-serif flex justify-center items-start min-h-screen bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800">
        <div className="mt-25 mx-auto rounded-2xl items-center shadow-2xl/30 bg-blue-200 p-8">
        <form onSubmit={handleSubmit}>
        <div className='flex items-center gap-x-5'>
            <button onClick={() => navigate("/")}>
      <img
        src={back}
        alt="back"
        className="w-5 h-5 p-1 rounded-full border-2 bg-gray-400"
      />
    </button>
            <h1 className="items-center text-xl font-bold">Forget Password</h1>
        </div>
{/* center lock image*/}
        <div className='flex justify-center items-center'>
        <div className='flex justify-center items-center mt-5 p-10 max-w-fit shadow-2xl/30 bg-gradient-to-b from-blue-600 via-blue-200 to-blue-800 rounded-full'>
            <img src={lock} alt="lock" width={100} height={100}/>
        </div>
        </div>  
        <div className='mt-10'>
          <h2 className='capitalize items-center text-gray-800'>please enter your email address or mobile number to recieve a verification code</h2>
          </div>
          <div className='mt-10'>
            <label For="email" className='pr-4'>Enter :</label>
           <input type="text" id='email' value={Input} placeholder='enter your email or mobile number'onChange={(e) => setInput(e.target.value)} 
           className='border-0 border-b-1 w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'/>
           </div>
           <div className='flex mt-10 items-center justify-center'>
           <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition" onClick={()=>navigate("/otp")}>
            Send OTP
          </button>
          </div>
       </form>
        </div>
        </div>
  )
}
export default Reset
