import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-darkGray border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary">
          ShopX
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-sm">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <Link to="/products" className="hover:text-primary transition">Products</Link>
          <Link to="/cart" className="hover:text-primary transition">Cart</Link>
        </div>

        {/* Auth */}
        <Link
          to="/login"
          className="bg-primary text-black px-4 py-2 rounded hover:opacity-90 transition"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
