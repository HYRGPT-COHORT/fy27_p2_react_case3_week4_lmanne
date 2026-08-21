import { useNavigate } from 'react-router-dom';

function ProductCard({ product, onAdd }) {
  const navigate = useNavigate();

  const {
    productID,
    productName,
    description,
    price,
    availableQuantity,
    productUrl,
    category
  } = product;

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-danger-subtle">
        {productUrl && (
          <img
            src={productUrl}
            className="card-img-top p-3"
            alt={productName}
            style={{ height: '220px', objectFit: 'contain' }}
          />
        )}
        <div className="card-body d-flex flex-column">
          <span className="badge text-bg-danger align-self-start mb-2">
            {category?.categoryName || 'General'}
          </span>
          <h4>{productName}</h4>
          <p className="text-secondary flex-grow-1">{description}</p>
          <h5 className="text-danger">₹{price.toFixed(2)}</h5>
          <p className={availableQuantity > 0 ? 'text-success' : 'text-danger'}>
            {availableQuantity > 0
              ? `${availableQuantity} available`
              : 'Out of Stock'}
          </p>

          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-danger w-50"
              onClick={() => navigate(`/products/${productID}`)}
            >
              Details
            </button>
            <button
              className="btn btn-danger w-50"
              disabled={availableQuantity === 0}
              onClick={() => onAdd(productID)}
            >
              {availableQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;