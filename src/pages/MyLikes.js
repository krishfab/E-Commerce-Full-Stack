// import React, { useEffect, useState } from "react";
// import ProductCard from "../components/ProductCard"; // adjust the path as needed

// const MyLikes = ({ onAddToCart }) => {
//   const [likedProducts, setLikedProducts] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (!token) return;

//     fetch(`${process.env.REACT_APP_API_BASE_URL}/users/my-likes`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to fetch liked products");
//         return res.json();
//       })
//       .then(data => {
//         if (Array.isArray(data)) {
//           setLikedProducts(data);
//         } else if (data.likedProducts) {
//           setLikedProducts(data.likedProducts);
//         }
//       })
//       .catch(err => {
//         console.error("Error fetching likes:", err);
//         setLikedProducts([]);
//       });
//   }, [token]);

//   if (!token) {
//     return <p>Please log in to see your liked products.</p>;
//   }

//  return (
//   <div className="liked-products-container">
//     <h2 style={{ width: "100%" }} className="text-center">My Liked Products</h2> {/* full width header */}

//     {likedProducts.length > 0 ? (
//       <div className="product-card-wrapper d-flex flex-wrap">
//         {likedProducts.map(product => (
//           <div key={product._id} className="product-card-item" style={{ flex: "1 1 22%", margin: "1%" }}>
//             <ProductCard
//               product={product}
//               onAddToCart={onAddToCart}
//               liked={true}
//             />
//           </div>
//         ))}
//       </div>
//     ) : (
//       <p>You have no liked products yet.</p>
//     )}
//   </div>
// );

// };

// export default MyLikes;

import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard"; // adjust path as needed

const MyLikes = () => {
  const [likedProducts, setLikedProducts] = useState([]);
  const [cart, setCart] = useState([]);  // simple cart state here
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    fetch(`${process.env.REACT_APP_API_BASE_URL}/users/my-likes`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch liked products");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setLikedProducts(data);
        } else if (data.likedProducts) {
          setLikedProducts(data.likedProducts);
        }
      })
      .catch(err => {
        console.error("Error fetching likes:", err);
        setLikedProducts([]);
      });
  }, [token]);

  const onAddToCart = (product) => {
    setCart(prevCart => [...prevCart, product]);
    alert(`Added ${product.name} to cart!`);
  };

  if (!token) {
    return <p>Please log in to see your liked products.</p>;
  }

  return (
    <div className="liked-products-container">
      <h2 style={{ width: "100%" }} className="text-center">My Liked Products</h2>

      {likedProducts.length > 0 ? (
        <div className="product-card-wrapper d-flex flex-wrap">
          {likedProducts.map(product => (
            <div key={product._id} className="product-card-item" style={{ flex: "1 1 22%", margin: "1%" }}>
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                liked={true}
              />
            </div>
          ))}
        </div>
      ) : (
        <p>You have no liked products yet.</p>
      )}
    </div>
  );
};

export default MyLikes;