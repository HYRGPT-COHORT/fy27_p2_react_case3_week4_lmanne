import { useEffect, useState } from 'react';
import { getOrders } from '../Services/orderService';
import { getErrorMessage } from '../Services/api';

function OrderHistoryPage({ user }) {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders(user.userID);
      setOrders(data);
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center py-5">Loading...</p>;

  return (
    <div className="container py-5">
      <h2 className="mb-4">Order History</h2>

      {message && <p className="alert alert-danger">{message}</p>}
      {!orders.length && <p className="alert alert-warning">No orders found.</p>}

      {orders.map((order) => {
        const { orderID, orderDate, paymentMethod, orderDetails = [] } = order;
        const total = orderDetails.reduce(
          (sum, detail) => sum + detail.quantity * detail.price,
          0
        );

        return (
          <div className="card shadow-sm border-danger-subtle mb-4" key={orderID}>
            <div className="card-header table-danger d-flex justify-content-between">
              <strong>Order #{orderID}</strong>
              <span>{new Date(orderDate).toLocaleString()}</span>
            </div>
            <div className="card-body">
              <p>
                <strong>Payment:</strong> {paymentMethod}
              </p>

              <div className="table-responsive">
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderDetails.map((detail) => (
                      <tr key={detail.orderDetailID}>
                        <td>{detail.product?.productName || 'Product'}</td>
                        <td>{detail.quantity}</td>
                        <td>₹{detail.price.toFixed(2)}</td>
                        <td>₹{(detail.quantity * detail.price).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h5 className="text-danger text-end">
                Total: ₹{total.toFixed(2)}
              </h5>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default OrderHistoryPage;