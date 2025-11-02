import axios from "axios";

export const addColorOrder = async (orderData) => {
  try {
    const response = await axios.post(
      `http://localhost:4000/ordersColors`,
      orderData
    );
    return response.data;
  } catch (error) {
    console.log("Error saving color order:", error);
    throw error;
  }
};

export const getColorOrders = async () => {
  const response = await axios.get(`http://localhost:4000/ordersColors`);
  return response.data;
};

export const getColorOrdersByUser = async (userId) => {
  const response = await axios.get(
    `http://localhost:4000/ordersColors?userId=${userId}`
  );
  return response.data;
};
