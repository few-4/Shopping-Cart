import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, totalAmount } =
    useContext(ProductContext);

  const navigate = useNavigate();

  return (
    <div className="p-8">
      <button
        onClick={() => navigate("/")}
        className="border-2 border-black px-4 py-2 rounded mb-6"
      >
        Back
      </button>

      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="border-2 border-black p-4 rounded mb-4 flex justify-between items-center"
            >
              <div>
                <h2 className="font-bold">{item.name}</h2>
                <p>${item.price}</p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="border-2 border-black px-3 py-1 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="border-2 border-black px-3 py-1 rounded"
                >
                  +
                </button>
              </div>

              <div>
                <p className="font-bold">${item.price * item.quantity}</p>
              </div>
            </div>
          ))}

          <div className="mt-6 border-t-2 pt-4">
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span>${totalAmount}</span>
            </div>

            {totalAmount >= 5000 && (
              <p className="mt-3 text-green-600 font-semibold">
                🎉 Free delivery unlocked!
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
