import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <h2 className="logo">🛍️ MyShop</h2>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cart">🛒 Cart ({totalItems})</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;