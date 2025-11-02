import { useEffect, useState } from "react";
import { getProductOrders } from "../../services/frontend/orderProductData";
import { getColorOrders } from "../../services/frontend/orderColorData";

const UserOrders = () => {
  const [productOrders, setProductOrders] = useState([]);
  const [colorOrders, setColorOrders] = useState([]);
  const userId = localStorage.getItem("USER_ID");

  useEffect(() => {
    // Fetch product orders
    getProductOrders().then((res) => {
      const userOrders = res.filter((order) => order.userId === userId);
      setProductOrders(userOrders);
    });

    // Fetch color orders
    getColorOrders().then((res) => {
      const userOrders = res.filter((order) => order.userId === userId);
      setColorOrders(userOrders);
    });
  }, [userId]);

  return (
    <div className="user-orders">
      <h2 className="page-title"> Order History</h2>

      {/* Product Orders */}
      <div className="orders-section">
        <h3 style={{ marginBottom: "22px", marginTop: "22px" }}>
          {" "}
          Product Orders
        </h3>
        {productOrders.length === 0 ? (
          <p>No product orders yet.</p>
        ) : (
          productOrders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h4>Order #{order.id}</h4>
                <span>{new Date(order.date).toLocaleString()}</span>
              </div>
              <ul style={{ listStyle: "none" }}>
                {order.items.map((item) => (
                  <li key={item.id} style={{ marginBottom: "12px" }}>
                    {item.product.name} × {item.quantity} = Rs.
                    {item.product.price * item.quantity}
                  </li>
                ))}
              </ul>
              <div className="order-total">
                <strong>Total:</strong> Rs. {order.totalAmount}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Color Orders */}
      <div className="orders-section">
        <h3 style={{ marginBottom: "22px", marginTop: "22px" }}>
          Color Orders
        </h3>
        {colorOrders.length === 0 ? (
          <p>No color orders yet.</p>
        ) : (
          colorOrders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h4>Order #{order.id}</h4>
                <span>{new Date(order.date).toLocaleString()}</span>
              </div>
              <ul style={{ listStyle: "none" }}>
                {order.items.map((item) => (
                  <li key={item.id} style={{ marginBottom: "12px" }}>
                    <span
                      className="color-sample"
                      style={{
                        display: "inline-block",
                        width: "20px",
                        height: "20px",
                        backgroundColor: item.product.code,
                        marginRight: "8px",
                        border: "1px solid #ccc",
                      }}
                    ></span>
                    {item.product.name} ({item.base}) × {item.quantity}L = Rs.
                    {item.product.price * item.quantity}
                  </li>
                ))}
              </ul>
              <div className="order-total">
                <strong>Total:</strong> Rs. {order.totalAmount}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserOrders;
