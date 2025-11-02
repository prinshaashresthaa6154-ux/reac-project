import axios from "axios";
import { toast } from "react-toastify";

const API_URL = "http://localhost:4000/cartData";

export const getCartByUser = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}?userId=${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart data:", error);
    throw error;
  }
};

export const addToCart = async (userId, userName, product) => {
  try {
    const existing = await axios.get(
      `${API_URL}?userId=${userId}&productId=${product.id}`
    );

    if (existing.data.length > 0) {
      const item = existing.data[0];

      const updated = await axios.patch(`${API_URL}/${item.id}`, {
        quantity: item.quantity + 1,
      });
      return updated.data;
    } else {
      const response = await axios.post(API_URL, {
        userId,
        userName,
        productId: product.id,
        quantity: 1,
        product,
      });
      return response.data;
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};

export const updateCartQuantity = async (cartId, quantity) => {
  try {
    const response = await axios.patch(`${API_URL}/${cartId}`, { quantity });
    return response.data;
  } catch (error) {
    console.error("Error updating cart item:", error);
    throw error;
  }
};

export const removeFromCart = async (cartId) => {
  try {
    await axios.delete(`${API_URL}/${cartId}`);
    console.log("Product Deleted");
    return true;
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
};
