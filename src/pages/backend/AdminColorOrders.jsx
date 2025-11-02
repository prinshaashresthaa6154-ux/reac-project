import { useEffect, useState } from "react";
import { getColorOrders } from "../../services/frontend/orderColorData";

const AdminColorOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getColorOrders().then((res) => setOrders(res));
  }, []);

  return (
    <div className="admin-orders">
      <h2 className="page-title">Color Orders</h2>

      {orders.length === 0 && <p className="empty-msg">No color orders yet.</p>}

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
                    <div
                      className="color-sample"
                      style={{ backgroundColor: item.product.code }}
                    ></div>
                    <span className="item-name">{item.product.name}</span>
                    <span className="item-qty">
                      {item.quantity}L, Base: {item.base}, Rs.
                      {item.product.price}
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

export default AdminColorOrders;
