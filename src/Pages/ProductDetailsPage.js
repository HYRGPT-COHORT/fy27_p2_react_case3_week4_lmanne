import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../Services/productService';
import { addCartItem } from '../Services/cartService';
import { getErrorMessage } from '../Services/api';

function ProductDetailsPage({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await getProductById(id);
      setProduct(data);
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  const handleAdd = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (quantity < 1 || quantity > product.availableQuantity) {
      setMessage(`Quantity must be from 1 to ${product.availableQuantity}.`);
      return;
    }

    try {
      await addCartItem({
        userID: user.userID,
        productID: product.productID,
        quantity
      });
      setMessage('Product added to cart.');
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <p>{message || 'Loading...'}</p>
      </div>
    );
  }

  const {
    productName,
    description,
    price,
    availableQuantity,
    productUrl,
    category
  } = product;

  return (
    <div className="container py-5">
      <div
        className="card shadow-sm border-danger-subtle p-4 mx-auto"
        style={{ maxWidth: '750px' }}
      >
        {productUrl && (
          <img
            src={productUrl}
            className="img-fluid mb-3"
            alt={productName}
            style={{ maxHeight: '350px', objectFit: 'contain' }}
          />
        )}
        <span className="badge text-bg-danger align-self-start">
          {category?.categoryName || 'General'}
        </span>
        <h2 className="mt-3">{productName}</h2>
        <p className="text-secondary">{description}</p>
        <h3 className="text-danger">₹{price.toFixed(2)}</h3>
        <p>{availableQuantity} available</p>

        {message && <p className="alert alert-info">{message}</p>}

        <div className="d-flex gap-2">
          <input
            type="number"
            min="1"
            max={availableQuantity}
            className="form-control"
            style={{ maxWidth: '120px' }}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
          <button
            className="btn btn-danger"
            disabled={availableQuantity === 0}
            onClick={handleAdd}
          >
            {availableQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/products')}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;