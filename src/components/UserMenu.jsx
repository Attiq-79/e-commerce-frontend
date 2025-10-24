import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import toast from "react-hot-toast";

const UserMenu = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    const loadUser = () => {
      const stored = localStorage.getItem("user");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setUserName(parsed.name || parsed.username || "User");
        } catch {
          setUserName("User");
        }
      } else {
        setUserName("User");
      }
    };

    loadUser();
    window.addEventListener("authChanged", loadUser);
    return () => window.removeEventListener("authChanged", loadUser);
  }, []);

  const handleLogout = async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");
const res = await fetch("http://localhost:5000/api/user/logout", {
  method: "GET",
  headers: accessToken
    ? { Authorization: `Bearer ${accessToken}` }
    : {},
  credentials: "include",
});


      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");

        window.dispatchEvent(new Event("authChanged"));
        toast.success(data.message || "Logout successful!");
        navigate("/login");
      } else {
        toast.error(data.message || "Logout failed!");
      }
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Something went wrong, please try again!");
    }
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
      >
        <FaUserCircle className="text-xl text-gray-700" />
        <span className="text-gray-700 font-medium">Accounts</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
          <button
            onClick={() => navigate("/orders")}
            className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            My Orders
          </button>
          <button
            onClick={() => navigate("/address")}
            className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            My Address
          </button>
          <hr className="my-1" />
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
