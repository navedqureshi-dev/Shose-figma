import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full h-14 bg-white border border-gray-300 flex items-center justify-between px-12">
      
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <img src="/icon.png" alt="Logo" className="h-8 w-8" />
        <h2 className="font-semibold text-lg">SUN CO.</h2>
      </div>

      {/* Right: View Cart */}
      <Link
        to="/cart"
        className="flex items-center gap-2 border border-black px-4 py-1 rounded hover:bg-emerald-500 hover:text-white transition"
      >
        <img src="/cart.png" alt="cart" />
        <span>View Cart</span>
      </Link>

    </nav>
  );
};

export default Navbar;
