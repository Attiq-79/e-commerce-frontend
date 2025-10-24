import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear all auth info
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user"); // agar user info store ki hai

    // Redirect to login page after logout
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold">Admin Dashboard</h1>
      <div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
