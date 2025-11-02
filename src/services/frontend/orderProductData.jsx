import axios from "axios";

export const addProductOrder = async (orderData) => {
  try {
    const response = await axios.post(
      `http://localhost:4000/ordersProducts`,
      orderData
    );
    return response.data;
  } catch (error) {
    console.log("Error saving product order:", error);
    throw error;
  }
};

export const getProductOrders = async () => {
  const response = await axios.get(`http://localhost:4000/ordersProducts`);
  return response.data;
};

export const getProductOrdersByUser = async (userId) => {
  const response = await axios.get(
    `http://localhost:4000/ordersProducts?userId=${userId}`
  );
  return response.data;
};
