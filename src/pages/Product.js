import React, { useEffect, useState, useContext } from 'react';
import ProductList from '../components/ProductList';
import AdminView from '../components/AdminView';
import UserView from '../components/UserView';
import UserContext from '../context/UserContext';
import Button from 'react-bootstrap';
import { Link } from 'react-router-dom'

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const { user } = useContext(UserContext);


  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/products/active`, {
      method: 'GET',
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, []);

  const renderView = () => {
    if (!user || !user.id) {
      return (
      <div className="text-center">
        <p className='page-title'>Please log in to view products.</p>
        <Link to="/login">
          <button className="btn btn-primary">Login</button>
        </Link>
      </div>
    );
  }

    if (user.isAdmin) {
      return <AdminView products={products} />;
    }

    return <UserView products={products} />;
  };

  return (
    <div className="container mt-5">
      {/* <h1>Product Catalog</h1> */}
      {renderView()}
    </div>
  );
};

export default ProductPage;