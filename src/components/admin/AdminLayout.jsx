import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const AdminLayout = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="p-6 overflow-y-auto bg-gray-100 flex-1">
          <Outlet /> {/* Nested Routes (Dashboard, Products, etc) */}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
