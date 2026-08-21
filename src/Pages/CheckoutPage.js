import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart } from '../Services/cartService';
import { placeOrder } from '../Services/orderService';
import { getErrorMessage } from '../Services/api';

function CheckoutPage({ user }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const data = await getCart(user.userID);
      setCart(data);

      if (!data.items.length) {
        navigate('/cart');
      }
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!paymentMethod) {
      setMessage('Please select a payment method.');
      return;
    }

    try {
      setLoading(true);
      await placeOrder({
        userID: user.userID,
        paymentMethod
      });
      navigate('/orders');
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  if (!cart) return <p className="text-center py-5">Loading...</p>;

  return (
    <div className="container py-5">
      <div
        className="card shadow-sm border-danger-subtle p-4 mx-auto"
        style={{ maxWidth: '650px' }}
      >
        <h2 className="text-danger">Checkout</h2>

        {message && <p className="alert alert-danger">{message}</p>}

        <h5>Order Summary</h5>
        {cart.items.map(({ cartItemID, productName, quantity, itemTotal }) => (
          <div
            className="d-flex justify-content-between border-bottom py-2"
            key={cartItemID}
          >
            <span>{productName} × {quantity}</span>
            <span>₹{itemTotal.toFixed(2)}</span>
          </div>
        ))}

        <h4 className="text-danger mt-3">
          Total: ₹{cart.totalAmount.toFixed(2)}
        </h4>

        <form onSubmit={handleSubmit}>
          <label className="form-label fw-bold mt-3">Payment Method</label>
          <select
            className="form-select"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="">Select payment method</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Cash on Delivery">Cash on Delivery</option>
          </select>

          <button
            className="btn btn-danger w-100 mt-3"
            disabled={!paymentMethod || loading}
          >
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;
