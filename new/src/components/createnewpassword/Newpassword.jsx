import { useState } from "react";
import { Navigate } from "react-router-dom"
import lock from '../../image/lock.svg'
import img from '../../image/back.svg'
const NewPassword = () => {
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [message, setMessage] = useState("");
  const oldPassword = "12345";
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
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800 font-serif">
      <div className="bg-blue-200 p-8 rounded-2xl shadow-lg w-96">
        <div className="flex items-center gap-x-4">
        <img src={img} alt="" className='w-5 h-5 p-1  rounded-full border-2   bg-gray-400 'onClick={() =>Navigate ('/Login')} />
        <h2 className="text-xl font-bold  text-center">Set New Password</h2>
        </div>
         <div className='flex justify-center items-center'>
                <div className='flex justify-center items-center mt-5 p-10 max-w-fit shadow-2xl/30 bg-gradient-to-b from-green-600 via-blue-200 to-green-800 rounded-full'>
                    <img src={lock} alt="lock" width={100} height={100}/>
                </div>
        </div>
        <h6 className="mt-5 capitalize items-center text-gray-800">Your New Password Must Be Different From Previously User Password ....</h6>
        <div className="mt-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Enter New Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {message && (<p className={`text-sm text-center mt-2 ${message.includes("✅") ? "text-green-600" : "text-red-500"}`}>{message}</p>)}
          <div className="flex justify-center items-center">
          <button type="submit" className=" bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition px-4 ">
            Confirm
          </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
};

export default NewPassword

