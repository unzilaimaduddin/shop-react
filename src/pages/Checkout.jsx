import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});
  const [ordered, setOrdered] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};

    if (form.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    }
    if (!/^03\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number, e.g. +923XX XXXXXXX";
    }
    if (form.address.trim().length < 10) {
      newErrors.address = "Address must be at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setOrdered(true);
      clearCart();
    }
  }

  if (ordered) {
    return (
      <div className="container">
        <p className="message">🎉 Thank you, {form.name}! Your order is placed.</p>
        <p className="message">
          <Link className="back-link" to="/">Continue shopping</Link>
        </p>
      </div>
    );
  }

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
      <h1>Checkout</h1>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
        />
        {errors.name && <p className="field-error">{errors.name}</p>}

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+923XX XXXXXXX"
        />
        {errors.phone && <p className="field-error">{errors.phone}</p>}

        <label>Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="House no, street, area, city"
          rows="3"
        />
        {errors.address && <p className="field-error">{errors.address}</p>}

        <h3 className="checkout-total">Total: ${totalPrice}</h3>

        <button className="add-btn" type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;