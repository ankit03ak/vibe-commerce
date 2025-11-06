import { ShoppingCart } from "lucide-react";
import logo from "../assets/logo.png";

const Header = ({ cartItemsCount, onCartClick }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Logo"
              className="h-10 w-auto sm:h-12 object-contain"
            />
            <div>
              <span className="text-xs sm:text-sm text-gray-600 block -mt-1">
                Shop Smart, Live Better
              </span>
            </div>
          </div>

          <button
            onClick={onCartClick}
            className="relative btn-primary flex items-center gap-2 rounded-2xl px-4 py-2"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline text-sm">Cart</span>

            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center animate-pulse-soft">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
