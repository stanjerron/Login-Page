import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/login/Login";
import Signup from "./components/signup/Signup";
import OtpPage from "./components/otp/Otp";
import Reset from "./components/reset/Reset";
import NewPassword from "./components/createnewpassword/Newpassword";
import Profilepage from "./components/Profilepage/Profilepage";
function App(){
    return (
   <Router>
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/reset" element={<Reset />} />
        <Route path="/newpassword" element={<NewPassword />} />
        <Route path="/Profilepage" element={<Profilepage/>}/>
    </Routes>
   </Router>
    );
}
export default App