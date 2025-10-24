import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/products");
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Products</h2>
        <Link
          to="/admin/products/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Product
        </Link>
      </div>

      <table className="w-full border-collapse border border-gray-300">
       <thead className="bg-gray-200">
  <tr>
    <th className="border p-2">Image</th>
    <th className="border p-2">Name</th>
    <th className="border p-2">Price</th>
    <th className="border p-2">Stock</th>
    <th className="border p-2">Category</th>
    <th className="border p-2">Created At</th> {/* ✅ New Column */}
    <th className="border p-2">Actions</th>
  </tr>
</thead>
        <tbody>
  {products.map((p) => (
    <tr key={p._id}>
      <td className="border p-2 text-center">
        {p.images && p.images.length > 0 ? (
          <img
            src={p.images[0]}
            alt={p.name}
            className="w-16 h-16 object-cover mx-auto rounded"
          />
        ) : (
          <span className="text-gray-500">No Image</span>
        )}
      </td>
      <td className="border p-2">{p.name}</td>
      <td className="border p-2">${p.price}</td>
      <td className="border p-2">{p.stock}</td>
      <td className="border p-2">{p.category ? p.category.name : "No Category"}</td>
      <td className="border p-2">
        {p.createdAt ? new Date(p.createdAt).toLocaleString() : "N/A"}
      </td>
      <td className="border p-2">
        <Link
          to={`/admin/products/edit/${p._id}`}
          className="px-3 py-1 bg-yellow-500 text-white rounded mr-2"
        >
          Edit
        </Link>
        <button
          onClick={() => deleteProduct(p._id)}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
};

export default Products;
