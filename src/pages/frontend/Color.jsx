import { useEffect, useState } from "react";
import { getAllColors } from "../../services/backend/colorData";
import { addColorToCart } from "../../services/frontend/colorCartData";
import { toast } from "react-toastify";

const Color = () => {
  const [colors, setColors] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(1); // default 1 Liter
  const [selectedBase, setSelectedBase] = useState("HQ-1");
  const [calculatedPrice, setCalculatedPrice] = useState(0);

  const userId = localStorage.getItem("USER_ID");
  const userName = localStorage.getItem("USER_NAME");

  useEffect(() => {
    getAllColors().then((response) => {
      setColors(response);
      if (response.length > 0) setSelectedColor(response[0]);
    });
  }, []);

  useEffect(() => {
    if (selectedColor) setCalculatedPrice(selectedSize * selectedColor.price);
  }, [selectedColor, selectedSize]);

  const handleColorChange = (e) => {
    const chosen = colors.find((c) => c.name === e.target.value);
    setSelectedColor(chosen);
  };

  const handleSizeChange = (e) => setSelectedSize(Number(e.target.value));

  const handleBaseChange = (e) => setSelectedBase(e.target.value);

  const handleAddToCart = async () => {
    if (!userId)
      return toast.error("Please login to add to cart", {
        position: "bottom-right",
      });

    const colorCartItem = {
      userId,
      userName,
      type: "color",
      product: {
        id: selectedColor.id,
        name: selectedColor.name,
        code: selectedColor.code,
        price: selectedColor.price,
      },
      base: selectedBase,
      quantity: selectedSize,
      total: selectedSize * selectedColor.price,
    };

    try {
      await addColorToCart(colorCartItem);
      toast.success(`${selectedColor.name} added to color cart`, {
        position: "bottom-right",
      });
    } catch (err) {
      toast.error("Error adding color to cart", { position: "bottom-right" });
    }
  };

  return (
    <div className="color-section">
      <h2>Request Color</h2>
      <div className="color-form">
        <div className="color-box">
          <div
            className="color"
            style={{
              backgroundColor: selectedColor?.code || "#fff",
              border: "none",
            }}
          ></div>
        </div>

        <div className="color-fields">
          <div className="c-field">
            <label>Color</label>
            <select onChange={handleColorChange}>
              {colors.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="c-field">
            <label>Base</label>
            <select onChange={handleBaseChange}>
              <option value="HQ-1">HQ-1</option>
              <option value="BW-1">BW-1</option>
              <option value="TE-1">TE-1</option>
              <option value="UD-1">UD-1</option>
              <option value="RE-1">RE-1</option>
              <option value="AD-1">AD-1</option>
            </select>
          </div>

          <div className="c-field">
            <label>Size</label>
            <select onChange={handleSizeChange}>
              <option value="1">1 Liter</option>
              <option value="4">4 Liters</option>
              <option value="10">10 Liters</option>
              <option value="20">20 Liters</option>
            </select>
          </div>

          <div className="c-field">
            <label>Price</label>
            <input type="text" value={calculatedPrice} readOnly />
          </div>

          <div className="c-field">
            <button onClick={handleAddToCart}>Add to Color Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Color;
