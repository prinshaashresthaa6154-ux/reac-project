import { useEffect, useState } from "react";
import { getProductOrders } from "../../services/frontend/orderProductData";

const AdminProductOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getProductOrders().then((res) => setOrders(res));
  }, []);

  return (
    <div className="admin-orders">
      <h2 className="page-title">Product Orders</h2>

      {orders.length === 0 && (
        <p className="empty-msg">No product orders yet.</p>
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <h3>Order #{order.id}</h3>
              <span className="order-date">
                {new Date(order.date).toLocaleString()}
              </span>
            </div>
            <p>
              <strong>User ID:</strong> {order.userId}
            </p>
            <p>
              <strong>Total:</strong> Rs. {order.totalAmount}
            </p>

            <div className="order-items">
              <h4>Items</h4>
              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    <span className="item-name">{item.product.name}</span>
                    <span className="item-qty">
                      {item.quantity} × Rs.{item.product.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-total">
              <strong>Total:</strong> Rs. {order.totalAmount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProductOrders;
