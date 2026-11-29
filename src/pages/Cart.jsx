import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart, totalPrice } =
    useCart();

  if (cart.length === 0) {
    return (
      <div className="container">
        <p className="message">Your cart is empty 🛒</p>
        <p className="message">
          <Link className="back-link" to="/">Go to shop</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>🛒 Your Cart</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-emoji">{item.emoji}</div>

            <div className="cart-info">
              <h3>{item.title}</h3>
              <p className="price">${item.price}</p>
            </div>

            <div className="qty-box">
              <button onClick={() => decreaseQty(item.id)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <p className="item-total">${item.price * item.quantity}</p>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              ❌
            </button>
          </div>
        ))}
      </div>

      <h2 className="cart-total">Total: ${totalPrice}</h2>

            <div style={{ textAlign: "right" }}>
        <Link className="add-btn checkout-link" to="/checkout">
          Proceed to Checkout
        </Link>
      </div>
      
    </div>
    
  );
}

export default Cart;