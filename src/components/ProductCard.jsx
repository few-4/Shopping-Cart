import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

const ProductCard = () => {
  const {
    filteredProducts,
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(ProductContext);

  return (
    <div className="flex flex-wrap justify-start gap-x-32 gap-y-10">
      {filteredProducts.map((product) => {
        const { id, name, description, price, image } = product;

        // check if item exists in cart
        const cartItem = cart.find((item) => item.id === id);

        return (
          <div
            key={id}
            className="card h-130 w-100 p-3 flex flex-col gap-2 border-2 border-black rounded-3xl mb-10"
          >
            <div className="image h-7/10 w-full rounded-3xl overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={image}
                alt={name}
              />
            </div>

            <div className="info p-3 h-3/10 w-full rounded-3xl flex flex-col gap-2">
              <h1 className="text-xl font-bold">{name}</h1>
              <p className="text-sm">{description}</p>

              <div className="flex justify-between items-center">
                <p className="text-lg font-bold">${price}</p>

                {/* BUTTON LOGIC */}
                {!cartItem ? (
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-white text-black flex items-center gap-2 px-3 py-1 rounded-full cursor-pointer border-2 border-black hover:bg-black hover:text-white hover:border-white"
                  >
                    <i className="ri-shopping-cart-line"></i> Add to Cart
                  </button>
                ) : (
                  <div className="flex items-center gap-3 border-2 border-black px-3 py-1 rounded-full">
                    <button
                      onClick={() => decreaseQuantity(id)}
                      className="font-bold"
                    >
                      -
                    </button>

                    <span>{cartItem.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(id)}
                      className="font-bold"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductCard;