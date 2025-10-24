import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    sku: "",
    category: "",
    images: [], // mix of URLs + Files
  });
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  // Fetch product + categories
  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
      setForm({
        ...data.product,
        images: data.product.images || [],
      });
    };

    const fetchCategories = async () => {
      const { data } = await axios.get("http://localhost:5000/api/category/get");
      setCategories(data.categories);
    };

    fetchProduct();
    fetchCategories();
  }, [id]);

  // Handle normal input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, images: [...form.images, ...files] });
  };

  // Remove image
  const handleRemoveImage = (index) => {
    const updated = [...form.images];
    updated.splice(index, 1);
    setForm({ ...form, images: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("sku", form.sku);
      formData.append("category", form.category);

      form.images.forEach((img) => {
        if (img instanceof File) {
          formData.append("images", img); // new file
        }
      });

      await axios.put(`http://localhost:5000/api/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      navigate("/admin/products");
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          value={form.name || ""}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <textarea
          name="description"
          value={form.description || ""}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="price"
          value={form.price || ""}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />

        <input
          type="number"
          name="stock"
          value={form.stock || ""}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <select
          name="category"
          value={form.category || ""}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Multiple Image Upload */}
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="border p-2 w-full"
        />

        {/* Preview Images */}
        <div className="flex flex-wrap gap-3 mt-2">
          {form.images.map((img, index) => (
            <div key={index} className="relative">
              <img
                src={img instanceof File ? URL.createObjectURL(img) : img}
                alt="preview"
                className="w-20 h-20 object-cover border rounded"
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                className="absolute top-0 right-0 bg-red-600 text-white px-1 rounded"
              >
                X
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
