import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  emptyCart,
  getCart,
  removeCartItem,
  updateCartItem
} from '../Services/cartService';
import { getErrorMessage } from '../Services/api';

function CartPage({ user }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState({
    items: [],
    numberOfItems: 0,
    totalAmount: 0
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const data = await getCart(user.userID);
      setCart(data);
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleQuantity = (id, value) => {
    setCart({
      ...cart,
      items: cart.items.map((item) =>
        item.cartItemID === id
          ? { ...item, quantity: Number(value) }
          : item
      )
    });
  };

  const handleUpdate = async (item) => {
    if (item.quantity < 1 || !Number.isInteger(item.quantity)) {
      setMessage('Quantity must be a positive integer.');
      return;
    }

    try {
      await updateCartItem(item.cartItemID, item.quantity);
      setMessage('Cart updated.');
      await loadCart();
    } catch (error) {
      setMessage(getErrorMessage(error));
      await loadCart();
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      setMessage('Item removed.');
      await loadCart();
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  const handleEmpty = async () => {
    try {
      await emptyCart(user.userID);
      setMessage('Cart emptied.');
      await loadCart();
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  };

  if (loading) return <p className="text-center py-5">Loading...</p>;

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between mb-3">
        <h2>Your Cart</h2>
        {cart.items.length > 0 && (
          <button className="btn btn-outline-danger" onClick={handleEmpty}>
            Empty Cart
          </button>
        )}
      </div>

      {message && <p className="alert alert-info">{message}</p>}

      {!cart.items.length ? (
        <p className="alert alert-warning">Your cart is empty.</p>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered table-hover bg-white">
              <thead className="table-danger">
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cart.items.map((item) => (
                  <tr key={item.cartItemID}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        {item.productUrl && (
                          <img
                            src={item.productUrl}
                            alt={item.productName}
                            style={{
                              width: '70px',
                              height: '70px',
                              objectFit: 'contain'
                            }}
                          />
                        )}
                        <span>{item.productName}</span>
                      </div>
                    </td>
                    <td>{item.categoryName}</td>
                    <td>₹{item.unitPrice.toFixed(2)}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        style={{ width: '90px' }}
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantity(item.cartItemID, e.target.value)
                        }
                      />
                    </td>
                    <td>₹{item.itemTotal.toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() => handleUpdate(item)}
                      >
                        Update
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleRemove(item.cartItemID)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="card border-danger-subtle p-3 ms-auto"
            style={{ maxWidth: '350px' }}
          >
            <h5>Items: {cart.numberOfItems}</h5>
            <h4 className="text-danger">
              Total: ₹{cart.totalAmount.toFixed(2)}
            </h4>
            <button className="btn btn-danger" onClick={() => navigate('/checkout')}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
