import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const handleCheckout = async () => {
    try {
      const stripe = await loadStripe("pk_test_51S8izvPxsVxoB386dKynixNH3CHjnkKbl52spWhBEUXgC0GqjCFWgEs8YzQ0KzrnPfahKuU8OSHtV4uVNK6iFfkE000btB8aeO");

      // ✅ Backend call
      const { data } = await axios.post("http://localhost:5000/api/checkout/create-checkout-session", {
        cart,
      });

      // ✅ Redirect to Stripe Checkout
      const result = await stripe.redirectToCheckout({
        sessionId: data.id,
      });

      if (result.error) {
        alert(result.error.message);
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed, please try again.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <h2 className="font-bold">{item.name}</h2>
                <p>${item.price} each</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() =>
                    item.qty > 1
                      ? updateQty(item._id, item.qty - 1)
                      : removeFromCart(item._id)
                  }
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  -
                </button>
                <span className="px-3">{item.qty}</span>
                <button
                  onClick={() => updateQty(item._id, item.qty + 1)}
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  +
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <p className="font-semibold">${item.qty * item.price}</p>
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="mt-6 text-right">
            <p className="text-lg font-semibold">Total Items: {totalQty}</p>
            <p className="text-xl font-bold">Total Price: ${totalPrice}</p>

            <button
              onClick={handleCheckout}
              className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
