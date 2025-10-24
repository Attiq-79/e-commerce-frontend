import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useSearch } from "../context/SearchContext"; // ✅ import search context

const Home = () => {
  const [products, setProducts] = useState([]);
  const { cart, addToCart, removeFromCart } = useCart(); // ✅ cart & removeFromCart bhi le liya
  const { searchText } = useSearch(); // ✅ get search text

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get("http://localhost:5000/api/products");
      setProducts(data.products);
    };
    fetchProducts();
  }, []);

  // ✅ filter products based on search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => {
          const inCart = cart.some((item) => item._id === product._id); // ✅ check if product is already in cart
          return (
            <div
              key={product._id}
              className="border rounded-lg p-4 shadow-md flex flex-col"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-96 object-cover rounded"
              />
              <h2 className="text-lg font-bold mt-2">{product.name}</h2>
              <p className="text-gray-600">${product.price}</p>

              {inCart ? (
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="mt-auto bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Remove from Cart
                </button>
              ) : (
                <button
                  onClick={() => addToCart(product)}
                  className="mt-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })
      ) : (
        <p className="text-gray-500 col-span-3">No products found</p>
      )}
    </div>
  );
};

export default Home;
