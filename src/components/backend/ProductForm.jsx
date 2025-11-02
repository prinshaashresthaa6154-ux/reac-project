import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import {
  addProduct,
  editProduct,
  getProductById,
} from "../../services/backend/productData";

const ProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState({
    name: "",
    type: "",
    price: "",
    quantity: "",
    productPicture: "",
    date: new Date().toISOString(),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  useEffect(() => {
    if (id) {
      getProductById(id).then((response) => {
        setData({
          ...data,
          name: response.name,
          type: response.type,
          price: response.price,
          quantity: response.quantity,
          productPicture: response.productPicture,
        });
      });
    }
  }, []);

  const handleSubmit = () => {
    let hasError = false;
    let validateError = {
      name: "",
      type: "",
      price: "",
      quantity: "",
    };

    if (data.name.trim() === "") {
      validateError.name = toast.error("Product Name is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.type.trim() === "") {
      validateError.type = toast.error("Product Type is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.price.trim() === "") {
      validateError.price = toast.error("Product Price is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.quantity.trim() === "") {
      validateError.quantity = toast.error("Product Quantity is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }

    if (!hasError) {
      if (!hasError) {
        if (id) {
          // UPDATE PRODUCT
          editProduct(id, data)
            .then(() => {
              navigate("/admin/products");
              toast.success("Edited Successfully", {
                position: "bottom-right",
              });
            })
            .catch((error) => console.log(error));
        } else {
          // CREATE PRODUCT
          addProduct(data)
            .then(() => {
              navigate("/admin/products");
              toast.success("Added Successfully", { position: "bottom-right" });
            })
            .catch((error) => console.log(error));
        }
      }
    } else {
      console.log("Error submitting the form");
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result;
        setData({ ...data, productPicture: base64Image });
      };
      reader.readAsDataURL(file);
      toast.success("Product image selected", { position: "bottom-right" });
    }
  };

  return (
    <div className="product-form-container">
      <div className="product-form-title">
        {id && <h2>Edit Product</h2>}
        {!id && <h2>Add Product</h2>}
      </div>
      <div className="product-form-section">
        <div className="product-form-field">
          <label className="product-form-label">Product Name</label>
          <input
            type="text"
            placeholder="Enter product name"
            className="product-form-input"
            name="name"
            value={data.name}
            onChange={handleChange}
          />
        </div>
        <div className="product-form-field">
          <label className="product-form-label">Product Quantity</label>
          <input
            type="text"
            placeholder="Enter the quantity"
            className="product-form-input"
            name="quantity"
            value={data.quantity}
            onChange={handleChange}
          />
        </div>
        <div className="product-form-field">
          <label className="product-form-label">Product Price</label>
          <input
            type="text"
            placeholder="Enter the price"
            className="product-form-input"
            name="price"
            value={data.price}
            onChange={handleChange}
          />
        </div>
        <div className="product-form-field">
          <label className="product-form-label">Product Type</label>
          <select
            className="product-form-input"
            name="type"
            value={data.type}
            onChange={handleChange}
          >
            <option value="">Choose a Type</option>
            <option value="Paint">Paint</option>
            <option value="Pipes">Pipes</option>
            <option value="Fittings">Fittings</option>
          </select>
        </div>
        <div className="product-form-field">
          <button className="product-form-btn" onClick={handleSubmit}>
            SUBMIT
          </button>
        </div>
      </div>
      <div className="product-image-section">
        <div className="image-form">
          <img
            src={data.productPicture || "default.jpg"}
            alt="Profile"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
            }}
          />
          <div className="file-upload">
            <input
              type="file"
              id="productUpload"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <label htmlFor="productUpload" className="upload-btn">
              Upload Product Picture
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
