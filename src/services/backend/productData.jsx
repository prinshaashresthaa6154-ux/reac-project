import axios from "axios";

export const getAllProducts = async () => {
  const response = await axios.get(`http://localhost:4000/productData`);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`http://localhost:4000/productData/${id}`);
  return response.data;
};

export const addProduct = async (productData) => {
  try {
    const response = await axios.post(
      `http://localhost:4000/productData`,
      productData
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const editProduct = async (id, productData) => {
  try {
    const response = await axios.put(
      `http://localhost:4000/productData/${id}`,
      productData
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(
      `http://localhost:4000/productData/${id}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
