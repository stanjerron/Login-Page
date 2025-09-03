import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/loginSlice";

const ProfilePage = () => {
  const user = useSelector((state) => state.login.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/"); 
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-600 via-pink-400 to-orange-400 flex justify-center items-center p-6 font-serif">
      <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl w-full max-w-md p-8">
       
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full border-4 border-transparent bg-gradient-to-tr from-purple-500 to-orange-400 p-1 shadow-lg">
            <img
              src="https://i.pravatar.cc/150"
              alt="profile"
              className="w-full h-full object-cover rounded-full border-4 border-white"
            />
          </div>
          <h2 className="text-2xl font-bold mt-4 text-gray-800">
            {user?.name || "John Doe"}
          </h2>
          <p className="text-gray-500">{user?.email || "johndoe@email.com"}</p>
          <button className="mt-4 px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition">
            ✏️ Edit Profile
          </button>
        </div>

        {/* Profile Details */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold border-b pb-2 text-gray-700">
            Account Details
          </h3>
          <div className="mt-4 space-y-3 text-gray-600">
            <p>
              <span className="font-medium">📞 Phone:</span> +91 9876543210
            </p>
            <p>
              <span className="font-medium">📍 Address:</span> Chennai, India
            </p>
            <p>
              <span className="font-medium">📅 Member Since:</span> Jan 2024
            </p>
          </div>
        </div>

        {/* Orders Section */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold border-b pb-2 text-gray-700">
            My Orders
          </h3>
          <ul className="mt-4 space-y-3">
            <li className="p-3 bg-gradient-to-r from-green-100 to-green-200 rounded-lg shadow-sm text-gray-800">
              ✅ Delivered
            </li>
            <li className="p-3 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg shadow-sm text-gray-800">
              🚚 Shipped
            </li>
            <li className="p-3 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg shadow-sm text-gray-800">
              ⏳ Pending
            </li>
          </ul>
        </div>

        {/* Logout Button */}
        <div className="mt-10 text-center">
          <button
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
