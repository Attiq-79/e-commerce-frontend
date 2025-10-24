import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const EditCategory = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("accessToken"); // JWT token from login
  const navigate = useNavigate();

  // Fetch category details
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/category/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setName(data.category.name);
        setSlug(data.category.slug || "");
        setDescription(data.category.description);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch category");
      }
    };

    fetchCategory();
  }, [id, token]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!name) return toast.error("Name is required");

    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5000/api/category/${id}`,
        { name, slug, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Category updated successfully");
      navigate("/admin/categories");
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("Unauthorized. Please login again.");
        navigate("/login");
      } else {
        toast.error(error.response?.data?.message || "Update failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Category</h2>
      <form onSubmit={handleUpdate} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Slug (optional)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-yellow-400 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default EditCategory;
