import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="container">
        <p className="message">Product not found.</p>
        <Link className="back-link" to="/">← Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <Link className="back-link" to="/">← Back to shop</Link>

      <div className="detail-card">
        <div className="detail-emoji">{product.emoji}</div>
        <div>
          <p className="category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>
          <button className="add-btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;