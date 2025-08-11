import React, { useEffect, useState, useContext } from 'react';
import FeaturedProducts from '../components/FeaturedProduct';
import UserContext from '../context/UserContext';
import HeaderBanner from '../components/HeaderBanner';
import SaleProducts from "../components/SaleProducts";
import { Notyf } from 'notyf';

const HomePage = ({ onAddToCart }) => {
  const { user } = useContext(UserContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`)
      .then(res => res.json())
      .then(data => {
        console.log("Fetched products:", data);
        setProducts(data);
      })
      .catch(err => console.error('Fetch error:', err));
  }, []);

  const addToCart = (product) => {
    console.log("Adding to cart:", product.name);
   const handleAddToCart = async (product) => {
       try {
         const token = localStorage.getItem("token");
   
         const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/cart/add-to-cart`, {
           method: "POST",
           headers: {
             "Content-Type": "application/json",
             Authorization: `Bearer ${token}`,
           },
           body: JSON.stringify({
             productId: product._id,
             quantity: 1,
           }),
         });
   
         const data = await response.json();
         const notyf = new Notyf();
   
         if (response.ok) {
           notyf.success(`${product.name} added to cart!`);
         } else {
           notyf.error(data.message || "Failed to add to cart.");
         }
       } catch (error) {
         console.error("Add to cart error:", error);
         alert("Something went wrong.");
       }
     };
  };

  return (
    <>
    <HeaderBanner />
    <div className="container home-bg mt-3">
      <FeaturedProducts products={products} onAddToCart={addToCart} />
      <SaleProducts onAddToCart={onAddToCart} />
    </div>
    </>
  );
};

export default HomePage;
