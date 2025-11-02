import { MdDelete } from "react-icons/md";
import {
  getCartByUser,
  removeFromCart,
  updateCartQuantity,
} from "../../services/frontend/cartData";
import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { addProductOrder } from "../../services/frontend/orderProductData";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const userId = localStorage.getItem("USER_ID");

  useEffect(() => {
    if (userId) {
      getCartByUser(userId).then((res) => setCart(res));
    }
  }, [userId]);

  const handleDelete = (id) => {
    removeFromCart(id).then(() => {
      setCart(cart.filter((item) => item.id !== id));
    });
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return; // prevent quantity < 1

    // update locally
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );

    // update in backend
    updateCartQuantity(itemId, newQuantity).catch((err) =>
      console.error("Error updating quantity:", err)
    );
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const discount = subtotal * 0.25; // 25% discount
  const total = subtotal - discount;

  const handleCheckout = async () => {
    if (cart.length === 0) return alert("Cart is empty!");

    const orderData = {
      userId,
      items: cart,
      totalAmount: total,
      date: new Date().toISOString(),
    };

    try {
      // 1. Save order to orders DB
      await addProductOrder(orderData);

      // 2. Remove all items from cart in backend
      await Promise.all(cart.map((item) => removeFromCart(item.id)));

      // 3. Clear local state
      setCart([]);

      alert("Order placed successfully!");
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Error placing order. Please try again.");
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
        {/* Cart Items */}
        <div className="cart-list-section">
          {cart.length === 0 && (
            <p className="empty-cart">Your cart is empty.</p>
          )}
          {cart.map((item) => (
            <div key={item.id} className="cart-box">
              <div
                className="image"
                style={{
                  backgroundImage: `url(${
                    item.product.productPicture || "default.jpg"
                  })`,
                }}
              ></div>
              <div className="cart-text">
                <div className="cart-product-name">{item.product.name}</div>
                <div className="cart-product-price">
                  Rs. {item.product.price} × {item.quantity} = Rs.{" "}
                  {item.product.price * item.quantity}
                </div>
              </div>
              <div className="cart-product-quantity">
                <button
                  className="qty-btn"
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity - 1)
                  }
                >
                  -
                </button>
                <input type="number" value={item.quantity} readOnly />
                <button
                  className="qty-btn"
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>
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

        {/* Cart Summary */}
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-item">
            <span>Subtotal</span>
            <span>Rs. {subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-item discount">
            <span>Discount (25%)</span>
            <span>- Rs. {discount.toFixed(2)}</span>
          </div>
          <div className="summary-item total">
            <span>Total</span>
            <span>Rs. {total.toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
