import React, { useContext, useState, useEffect } from 'react';
import { Card, Button } from 'react-bootstrap';
import UserContext from '../context/UserContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const ProductCard = ({ product, onSelect, onAddToCart, liked: likedProp = false }) => {
  const { user, fetchUserDetails } = useContext(UserContext);
  const token = localStorage.getItem("token");

  const [liked, setLiked] = useState(likedProp);

useEffect(() => {
  if (user && user.likedProducts) {
    const isLiked = user.likedProducts.some(
      (likedProd) => likedProd._id.toString() === product._id.toString()
    );
    setLiked(isLiked);
  } else {
    setLiked(false);
  }
}, [user, product._id]);

  const handleClick = () => {
    onSelect(product);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleLike = async (e) => {
    e.stopPropagation();
    if (!token) {
      alert("Please log in to like products.");
      return;
    }

    try {
      const endpoint = liked
        ? `${process.env.REACT_APP_API_BASE_URL}/users/unlike/${product._id}`
        : `${process.env.REACT_APP_API_BASE_URL}/users/like/${product._id}`;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const text = await res.text();
        console.error(`Failed to toggle like. Status: ${res.status}, Response: ${text}`);
        alert(`Failed to toggle like: ${res.status}`);
        return;
      }

      setLiked(!liked);
      if (fetchUserDetails) {
        fetchUserDetails(); 
      } else {
        console.warn("fetchUserDetails function not found in UserContext");
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  return (
    <Card
      className="shadow-sm rounded text-center h-100 m-2"
      onClick={handleClick}
    >
      {product.imageFilename && (
        <Card.Img
          variant="top"
          src={`http://localhost:4000/uploads/${product.imageFilename}`}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/images/placeholder.png";
          }}
          style={{ height: '180px', objectFit: 'cover' }}
        />
      )}

      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="card-text text-truncate">{product.description}</Card.Text>
        <Card.Text className="fw-bold">₱{product.price}</Card.Text>

        {/* Like Button */}
        <Button
          variant="link"
          onClick={handleLike}
          className="p-0 mb-2"
        >
          {liked ? (
            <FaHeart color="red" size={20} />
          ) : (
            <FaRegHeart color="red" size={20} />
          )}
        </Button>

        {/* Add to Cart Button */}
        {user && !user.isAdmin && (
          <Button variant="dark" onClick={handleAdd} className="mt-auto">
            Add to Cart
          </Button>
        )}
      </Card.Body>
    </Card>
  );
};

export default ProductCard;