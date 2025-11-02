import { useEffect, useState } from "react";
import { deleteColor, getAllColors } from "../../services/backend/colorData";
import { NavLink } from "react-router";
import { toast } from "react-toastify";

const Colors = () => {
  const [colors, setColor] = useState([]);

  useEffect(() => {
    getAllColors().then((response) => {
      setColor(response);
    });
  }, []);

  const handleDelete = (id) => {
    deleteColor(id)
      .then(() => {
        getAllColors().then((response) => {
          setColor(response);
          toast.error("Color Deleted", { position: "bottom-right" });
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="colors-page">
      {/* Header */}
      <div className="colors-header">
        <h2>Color Database</h2>
        <NavLink to={`/admin/colors/add`}>
          <button className="add-color-btn">ADD</button>
        </NavLink>
      </div>

      {/* Color List */}
      <div className="colors-list-section">
        {colors.map((color) => (
          <div key={color.id} className="color-box">
            <div
              className="color"
              style={{ backgroundColor: color.code }}
            ></div>
            <div className="color-text">
              <div className="color-name">{color.name}</div>
              <div className="color-code">{color.code}</div>
            </div>
            <div className="color-act-btns">
              <NavLink to={`/admin/colors/edit/${color.id}`}>
                <button className="btn-edit">Edit</button>
              </NavLink>
              <button
                className="btn-delete"
                onClick={() => handleDelete(color.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Colors;
