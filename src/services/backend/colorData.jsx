import axios from "axios";

export const getAllColors = async () => {
  const response = await axios.get(`http://localhost:4000/colorData`);
  return response.data;
};

export const getColorById = async (id) => {
  const response = await axios.get(`http://localhost:4000/colorData/${id}`);
  return response.data;
};

export const getColorByCode = async (code) => {
  const response = await axios.get(`http://localhost:4000/colorData/${code}`);
  return response.data;
};

export const addColor = async (colorData) => {
  try {
    const response = await axios.post(
      `http://localhost:4000/colorData`,
      colorData
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const editColor = async (id, colorData) => {
  try {
    const response = await axios.put(
      `http://localhost:4000/colorData/${id}`,
      colorData
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteColor = async (id) => {
  try {
    const response = await axios.delete(
      `http://localhost:4000/colorData/${id}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
