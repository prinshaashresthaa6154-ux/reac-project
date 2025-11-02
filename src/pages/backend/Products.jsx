import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import {
  deleteProduct,
  getAllProducts,
} from "../../services/backend/productData";
import ProdcutRow from "../../components/backend/ProductRow";

const Products = () => {
  const [products, setProduct] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = products.slice(firstIndex, lastIndex);
  const nPages = Math.ceil(products.length / recordsPerPage);
  const totalNumbers = [...Array(nPages + 1).keys()].slice(1);

  useEffect(() => {
    getAllProducts().then((response) => {
      setProduct(response);
    });
  }, []);

  const handleDelete = (id) => {
    deleteProduct(id)
      .then(() => {
        getAllProducts().then((response) => {
          setProduct(response);
          toast.error("Product Deleted", { position: "bottom-right" });
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const previousPage = () => {
    if (currentPage !== 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const nextPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const changeCurrentPage = (id) => {
    setCurrentPage(id);
  };

  return (
    <>
      <div className="table-container">
        <div className="table-headding">
          <h2>PRODUCT TABLE</h2>
          <NavLink to={`/admin/products/add`}>
            <button>ADD</button>
          </NavLink>
        </div>
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>IMAGE</th>
                <th>NAME</th>
                <th>QUANTITY</th>
                <th>PRICE</th>
                <th>TYPE</th>
                <th>DATE</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              <ProdcutRow productData={records} handleDelete={handleDelete} />
            </tbody>
          </table>

          <div className="table-number-section">
            <ul className="table-number-list">
              <li className="table-option">
                <a onClick={previousPage}>Prev</a>
              </li>
              {totalNumbers.map((num, index) => {
                return (
                  <li
                    className={`table-numbers ${
                      currentPage === num ? "active" : ""
                    }`}
                    key={index}
                  >
                    <a onClick={() => changeCurrentPage(num)}>{num}</a>
                  </li>
                );
              })}
              <li className="table-option">
                <a onClick={nextPage}>Next</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
