import { Link } from "react-router-dom";
import { ShoppingCart, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
  setSearchTerm,
  clearSearch,
} from "../../features/search/searchSlice";

function Navbar() {
  const dispatch = useDispatch();

  const { totalQuantity } = useSelector((state) => state.cart);

  const { searchTerm } = useSelector(
    (state) => state.search
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-blue-600"
        >
          ShopKart
        </Link>

        {/* Search */}
        <div className="hidden md:flex items-center border rounded-lg overflow-hidden w-96">

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="w-full px-4 py-2 outline-none"
          />

          {searchTerm && (
            <button
              onClick={() => dispatch(clearSearch())}
              className="px-3 text-gray-500 hover:text-red-500"
            >
              ✕
            </button>
          )}

          <button className="px-4">
            <Search size={20} />
          </button>
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative"
        >
          <ShoppingCart size={28} />

          <span
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs px-2"
          >
            {totalQuantity}
          </span>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;