import { NavLink } from "react-router";

const ProductRow = (props) => {
  return (
    <>
      {props.productData &&
        props.productData.map((data, index) => {
          return (
            <tr key={index} style={{ height: "auto" }}>
              <td>
                <img
                  src={data.productPicture}
                  alt="picture"
                  style={{ width: "80px" }}
                />
              </td>
              <td>{data.name}</td>
              <td>{data.quantity} Qty.</td>
              <td>Rs. {data.price}</td>
              <td>{data.type}</td>
              <td>{data.date}</td>
              <td className="table-btns" style={{ height: "150px" }}>
                <NavLink to={`/admin/products/edit/${data.id}`}>
                  <button className="edit-btn">EDIT</button>
                </NavLink>
                <button
                  className="del-btn"
                  onClick={() => props.handleDelete(data.id)}
                >
                  DELETE
                </button>
              </td>
            </tr>
          );
        })}
    </>
  );
};

export default ProductRow;
