import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const SaleProducts = ({ onAddToCart }) => {
  const [saleProducts, setSaleProducts] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/products/sale`)
      .then(res => res.json())
      .then(data => setSaleProducts(data))
      .catch(err => console.error("Error fetching sale products:", err));
  }, []);

  if (!saleProducts.length) return <p>No discounted products right now.</p>;

  return (
    <section style={{ padding: "2rem 1rem" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#007bff" }}>
        Products on Sale 🔥
      </h2>
      <div className="product-card-wrapper d-flex flex-wrap justify-content-center">
        {saleProducts.map(product => (
          <div
            key={product._id}
            style={{ flex: "0 1 22%", maxWidth: "300px", margin: "0.5rem" }}
          >
            <ProductCard product={product} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SaleProducts;