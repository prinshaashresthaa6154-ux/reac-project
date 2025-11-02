import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  addColor,
  editColor,
  getColorById,
} from "../../services/backend/colorData";
import { toast } from "react-toastify";

const ColorForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState({
    name: "",
    code: "",
    price: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  useEffect(() => {
    if (id) {
      getColorById(id).then((response) => {
        setData({
          ...data,
          name: response.name,
          code: response.code,
          price: response.price,
        });
      });
    }
  }, []);

  const handleSubmit = () => {
    let hasError = false;
    let validateError = {
      name: "",
      code: "",
      price: "",
    };

    if (data.name.trim() === "") {
      validateError.name = toast.error("Color Name is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.code.trim() === "") {
      validateError.code = toast.error("Color Code is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.price.trim() === "") {
      validateError.price = toast.error("Color Price is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }

    if (!hasError) {
      if (!hasError) {
        if (id) {
          // UPDATE COLOR
          editColor(id, data)
            .then(() => {
              navigate("/admin/colors");
              toast.success("Edited Successfully", {
                position: "bottom-right",
              });
            })
            .catch((error) => console.log(error));
        } else {
          // CREATE COLOR
          addColor(data)
            .then(() => {
              navigate("/admin/colors");
              toast.success("Added Successfully", { position: "bottom-right" });
            })
            .catch((error) => console.log(error));
        }
      }
    } else {
      console.log("Error submitting the form");
    }
  };

  return (
    <div className="product-form-container">
      <div className="product-form-title">
        {id && <h2>Edit Color</h2>}
        {!id && <h2>Add Color</h2>}
      </div>
      <div className="product-form-section">
        <div className="product-form-field">
          <label className="product-form-label">Color Name</label>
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
          <label className="product-form-label">Color Code</label>
          <input
            type="text"
            placeholder="Enter the quantity"
            className="product-form-input"
            name="code"
            value={data.code}
            onChange={handleChange}
          />
        </div>
        <div className="product-form-field">
          <label className="product-form-label">Color Price</label>
          <input
            type="text"
            placeholder="Enter the quantity"
            className="product-form-input"
            name="price"
            value={data.price}
            onChange={handleChange}
          />
        </div>
        <div className="product-form-field">
          <button className="product-form-btn" onClick={handleSubmit}>
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColorForm;
