import axios from "axios";

// Get all color cart items for a user
export const getColorCartByUser = async (userId) => {
  const response = await axios.get(
    `http://localhost:4000/colorCart?userId=${userId}`
  );
  return response.data;
};

// Add color to cart
export const addColorToCart = async (colorCartItem) => {
  try {
    const response = await axios.post(
      `http://localhost:4000/colorCart`,
      colorCartItem
    );
    return response.data;
  } catch (error) {
    console.log("Error adding color to cart:", error);
    throw error;
  }
};

// Remove color from cart
export const removeColorFromCart = async (id) => {
  try {
    const response = await axios.delete(
      `http://localhost:4000/colorCart/${id}`
    );
    return response.data;
  } catch (error) {
    console.log("Error removing color from cart:", error);
    throw error;
  }
};
