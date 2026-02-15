import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { setSelectedCategory, cart } = useContext(ProductContext);
  const navigate = useNavigate();

  // ✅ Calculate total quantity
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="p-8 h-screen w-full">
      <nav className="flex justify-between items-center border-2 px-10 rounded-full mb-10">
        <ul className="flex justify-between gap-5">
          <li onClick={() => setSelectedCategory("Men")} className="cursor-pointer">
            Men
          </li>
          <li onClick={() => setSelectedCategory("Women")} className="cursor-pointer">
            Women
          </li>
          <li onClick={() => setSelectedCategory("Kids")} className="cursor-pointer">
            Kids
          </li>
          <li onClick={() => setSelectedCategory("Footwear")} className="cursor-pointer">
            Footwear
          </li>
        </ul>

        <h1 className="h-20 flex items-center cursor-pointer font-bold text-2xl">
          FEW4
        </h1>

        <div className="flex gap-5">
          <div className="relative">
            <i
              onClick={() => navigate("/cart")}
              className="ri-shopping-cart-line border-black border-2 px-2 py-1 rounded-full cursor-pointer hover:bg-black hover:text-white"
            >
              Cart
            </i>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
        </div>
      </nav>

      <ProductCard />
    </div>
  );
};

export default Home;