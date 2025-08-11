import React, { useEffect, useState } from "react";

const AdminSaleManager = () => {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [isOnSale, setIsOnSale] = useState(false);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const token = localStorage.getItem("token");

  // Fetch all products on load
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/products/all`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products", err));
  }, [token]);

  // When product changes, populate sale fields
  useEffect(() => {
    if (!selectedProductId) return;

    const product = products.find((p) => p._id === selectedProductId);
    if (product && product.sale) {
      setIsOnSale(product.sale.isOnSale || false);
      setDiscountPercentage(product.sale.discountPercentage || 0);
    } else {
      setIsOnSale(false);
      setDiscountPercentage(0);
    }
  }, [selectedProductId, products]);

  const handleSave = () => {
    console.log("PATCH URL:", `${process.env.REACT_APP_API_BASE_URL}/products/${selectedProductId}/sale`);
    console.log("Payload:", { isOnSale, discountPercentage });
    fetch(`${process.env.REACT_APP_API_BASE_URL}/products/${selectedProductId}/sale`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isOnSale, discountPercentage }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to update sale");
        return res.json();
      })
      .then(() => alert("Sale updated successfully"))
      .catch((err) => alert(`Error: ${err.message}`));
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>Manage Product Sales</h2>

      <label>
        Select Product:
        <select
          value={selectedProductId}
          onChange={(e) => setSelectedProductId(e.target.value)}
        >
          <option value="">-- Select --</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      {selectedProductId && (
        <>
          <div style={{ marginTop: 20 }}>
            <label>
              <input
                type="checkbox"
                checked={isOnSale}
                onChange={() => setIsOnSale(!isOnSale)}
              />
              {" "}Is On Sale
            </label>
          </div>

          <div style={{ marginTop: 10 }}>
            <label>
              Discount Percentage (%):
              <input
                type="number"
                min="0"
                max="100"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(Number(e.target.value))}
                disabled={!isOnSale}
                style={{ width: "100%" }}
              />
            </label>
          </div>

          <button
            onClick={handleSave}
            disabled={!selectedProductId}
            style={{ marginTop: 20, width: "100%", padding: "10px" }}
          >
            Save Sale
          </button>
        </>
      )}
    </div>
  );
};

export default AdminSaleManager;