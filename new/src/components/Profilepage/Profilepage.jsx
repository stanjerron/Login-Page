import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/loginSlice";
const ProfilePage = () => {
  const user = useSelector((state) => state.login.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();   // for navigation

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");   // redirect to login page
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 via-blue-200 to-blue-800 flex justify-center items-center p-6">
      <div className="bg-blue-100 shadow-xl rounded-2xl w-full max-w-md p-6">
        {/* Profile Image */}
        <div className="flex flex-col items-center">
          <img
            src=""
            alt=""
            className="w-28 h-28 rounded-full border-4 border-blue-500 shadow-md"
          />
          <h2 className="text-2xl font-bold mt-4">{user?.name}</h2>
          <p className="text-gray-500">{user?.email}</p>
          <button className="mt-3 bg-blue-600 text-white py-2 px-4 rounded-xl hover:bg-blue-700 transition">
            Edit Profile
          </button>
        </div>

        {/* Profile Details */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold border-b pb-2">Account Details</h3>
          <div className="mt-4 space-y-3">
            <p><span className="font-medium">Phone: </span></p>
            <p><span className="font-medium">Address: </span></p>
            <p><span className="font-medium">Member Since: </span></p>
          </div>
        </div>

        {/* Orders Section */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold border-b pb-2">My Orders</h3>
          <ul className="mt-3 space-y-2">
            <li className="p-3 bg-gray-50 rounded-lg shadow-sm">Delivered</li>
            <li className="p-3 bg-gray-50 rounded-lg shadow-sm">Shipped</li>
            <li className="p-3 bg-gray-50 rounded-lg shadow-sm">Pending</li>
          </ul>
        </div>

        {/* Logout Button */}
        <div className="mt-8 text-center">
          <button
            className="bg-red-600 text-white py-2 px-6 rounded-xl hover:bg-red-700 transition"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
