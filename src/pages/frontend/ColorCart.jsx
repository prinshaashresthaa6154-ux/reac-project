import { useEffect, useState } from "react";
import {
  getColorCartByUser,
  removeColorFromCart,
} from "../../services/frontend/colorCartData";
import { MdDelete } from "react-icons/md";
import { NavLink } from "react-router";
import { addColorOrder } from "../../services/frontend/orderColorData";
import { toast } from "react-toastify";

const ColorCart = () => {
  const [cart, setCart] = useState([]);
  const userId = localStorage.getItem("USER_ID");

  // fetch cart from backend
  const fetchCart = async () => {
    if (!userId) return;
    try {
      const res = await getColorCartByUser(userId);
      setCart(res || []); // make sure empty array if nothing
    } catch (err) {
      console.error("Error fetching color cart:", err);
      setCart([]);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [userId]);

  const handleDelete = (id) => {
    removeColorFromCart(id).then(() => {
      setCart(cart.filter((item) => item.id !== id));
    });
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.total, 0);

  const handleColorCheckout = async () => {
    if (cart.length === 0) return alert("No color requests!");

    const orderData = {
      userId,
      items: cart,
      totalAmount: totalPrice,
      date: new Date().toISOString(),
    };

    try {
      // 1. Save color order to backend
      await addColorOrder(orderData);

      // 2. Remove all items from color cart in backend
      await Promise.all(cart.map((item) => removeColorFromCart(item.id)));

      // 3. Clear local state
      setCart([]);

      toast.success("Color order placed successfully!", {
        position: "bottom-right",
      });
    } catch (err) {
      console.error("Color checkout error:", err);
      alert("Error placing color order. Please try again.");
    }
  };

  return (
    <div className="cart-section">
      <div className="cart-header" style={{ display: "flex", gap: "32px" }}>
        <NavLink to={`/cart`} style={{ textDecoration: "none" }}>
          <h2>My Cart</h2>
        </NavLink>
        <NavLink to={`/cart-color`} style={{ textDecoration: "none" }}>
          <h2>My Color</h2>
        </NavLink>
      </div>

      <div className="cart-main">
        <div className="cart-list-section">
          {cart.length === 0 && (
            <p className="empty-cart">Your cart is empty.</p>
          )}
          {cart.map((item) => (
            <div key={item.id} className="cart-box">
              <div
                className="image"
                style={{ backgroundColor: item.product.code }}
              ></div>

              <div className="cart-text">
                <div className="cart-product-name">{item.product.name}</div>
                <div className="cart-product-price">
                  Rs. {item.product.price} × {item.quantity} L
                </div>
                <div className="cart-product-base">Base: {item.base}</div>
              </div>

              <div className="cart-product-quantity">
                <input type="text" value={item.quantity} readOnly />
              </div>

              <div className="cart-act-btns">
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(item.id)}
                >
                  <MdDelete />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-item total">
            <p>Total: Rs. {totalPrice}</p>
          </div>
          <button className="checkout-btn" onClick={handleColorCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColorCart;
