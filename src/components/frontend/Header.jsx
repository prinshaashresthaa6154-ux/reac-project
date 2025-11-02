import { FaCartShopping } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { NavLink } from "react-router";
import { AuthContext } from "../../provider/frontend/AuthProvider";
import { useContext } from "react";

const Header = () => {
  const id = localStorage.getItem("USER_ID");
  const pfp = localStorage.getItem("USER_IMAGE");

  const { isLogin } = useContext(AuthContext);

  return (
    <div className="user-header-section">
      <div className="user-header-logo">
        <span className="main-logo">MN</span>
        <span>HARDWARES</span>
      </div>

      <div className="user-header-nav">
        <ul className="user-header-navlinks">
          <NavLink to={`/`}>
            <li className="user-header-navitems">HOME</li>
          </NavLink>
          <NavLink to={`/product`}>
            <li className="user-header-navitems">PRODUCTS</li>
          </NavLink>
          <NavLink to={`/color`}>
            <li className="user-header-navitems">COLORS</li>
          </NavLink>
          <NavLink to={`/contact`}>
            <li className="user-header-navitems">CONTACT US</li>
          </NavLink>
        </ul>
      </div>

      <div className="user-header-btns">
        <NavLink to={`/cart`}>
          <FaCartShopping size={28} />
        </NavLink>
        <div className="profile-btn">
          {isLogin ? (
            <NavLink to={`/profile/${id}`}>
              <img
                src={pfp}
                alt="Profile"
                className="avatar"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                }}
              />
              <span>PROFILE</span>
            </NavLink>
          ) : (
            <NavLink to={`/login`}>
              <CgProfile size={28} />
              <span>LOGIN</span>
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
