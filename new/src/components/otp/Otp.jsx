import { useState } from "react"
const OtpPage = () => {
  const [otp,setOtp] = useState(new Array(6).fill(""))
  const [message,setMessage] = useState("")
  const handleChange = (element,index) => {
    if(isNaN(element.value)) return false
    let newOtp = [...otp]
    newOtp[index] = element.value
    setOtp(newOtp)
    if(element.value && element.nextSibling){
      element.nextSibling.focus()
    }
  }
  const handleVerify = () => {
    const enteredOtp = otp.join("")
    if(enteredOtp.length === 6){
      setMessage("Entered OTP: "+enteredOtp)
    }else{
      setMessage("Please enter all 6 digits")
    }
  }
return(
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800">
      <div className="bg-gray-200 shadow-lg rounded-2xl p-8 w-80">
        <h2 className="text-2xl font-bold text-center mb-4">OTP Verification</h2>
        <p className="text-gray-600 text-center mb-6">Enter the 6-digit OTP sent to your email/phone</p>
        <div className="flex justify-between mb-6">
          {otp.map((data,index)=>(
            <input key={index} type="text" maxLength="1" className="w-10 h-12 text-center text-lg border border-gray-400 rounded focus:outline-blue-500" value={data} onChange={(e)=>handleChange(e.target,index)} onFocus={(e)=>e.target.select()}/>
          ))}
        </div>
        <button onClick={handleVerify} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Verify OTP</button>
        {message && <p className="mt-4 text-center font-medium">{message}</p>}
      </div>
    </div>
  )
}
export default OtpPage
