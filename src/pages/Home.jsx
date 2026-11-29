import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

const categories = ["All", ...new Set(products.map((p) => p.category))];

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={cat === category ? "category-btn active" : "category-btn"}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="message">No products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <Link
              className="product-link"
              to={`/product/${product.id}`}
              key={product.id}
            >
              <div className="product-card">
                <div className="product-emoji">{product.emoji}</div>
                <h3>{product.title}</h3>
                <p className="price">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;