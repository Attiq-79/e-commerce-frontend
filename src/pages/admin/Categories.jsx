import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/category/get", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setCategories(data.categories);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch categories");
      }
    };

    fetchCategories();
  }, [accessToken]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await axios.delete(`http://localhost:5000/api/category/${id}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        toast.success("Category deleted");

        // Refetch after deletion
        const { data } = await axios.get("http://localhost:5000/api/category/get", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setCategories(data.categories);
      } catch (error) {
        toast.error(error.response?.data?.message || "Delete failed");
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Categories</h2>
        <Link to="/admin/categories/add" className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Category
        </Link>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Slug</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Created At</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat._id}>
              <td className="p-2 border">{cat.name}</td>
              <td className="p-2 border">{cat.slug}</td>
              <td className="p-2 border">{cat.description}</td>
              <td className="p-2 border">
                {new Date(cat.createdAt).toLocaleString()}
              </td>
              <td className="p-2 border flex gap-2">
                <Link
                  to={`/admin/categories/edit/${cat._id}`}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(cat._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {categories.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No categories found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Categories;
