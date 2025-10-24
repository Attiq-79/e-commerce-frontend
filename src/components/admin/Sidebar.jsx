import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <nav className="flex flex-col space-y-3">
        <Link to="/admin/dashboard">📊 Dashboard</Link>
        <Link to="/admin/products">🛒 Products</Link>
        <Link to="/admin/categories">📂 Categories</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
