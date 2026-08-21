import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../Components/ProductCard';
import { addCartItem } from '../Services/cartService';
import { getErrorMessage } from '../Services/api';
import { getAllProducts, searchProducts } from '../Services/productService';

function ProductsPage({ user }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);

    try {
      const data = value.trim()
        ? await searchProducts(value)
        : await getAllProducts();
      setProducts(data);
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  const handleAdd = async (productID) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await addCartItem({
        userID: user.userID,
        productID,
        quantity: 1
      });
      setSuccess(true);
      setMessage('Product added to cart.');
    } catch (error) {
      setSuccess(false);
      setMessage(getErrorMessage(error));
    }
  };

  if (loading) return <p className="text-center py-5">Loading...</p>;

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>All Products</h2>
        <input
          className="form-control"
          style={{ maxWidth: '400px' }}
          placeholder="Search by name or category"
          value={search}
          onChange={handleSearch}
        />
      </div>

      {message && (
        <p className={`alert ${success ? 'alert-success' : 'alert-info'}`}>
          {message}
        </p>
      )}

      <div className="row">
        {products.map((product) => (
          <ProductCard
            key={product.productID}
            product={product}
            onAdd={handleAdd}
          />
        ))}
      </div>

      {!products.length && <p className="alert alert-warning">No products found.</p>}
    </div>
  );
}

export default ProductsPage;