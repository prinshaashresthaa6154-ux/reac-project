import { NavLink } from "react-router";

const Sidebar = () => {
  return (
    <>
      <div className="admin-sidebar-container">
        <ul>
          <NavLink to={`/admin/dashboard`}>
            <li>Dashboard</li>
          </NavLink>
          <NavLink to={`/admin/users`}>
            <li>User Database</li>
          </NavLink>
          <NavLink to={`/admin/products`}>
            <li>Product Database</li>
          </NavLink>
          <NavLink to={`/admin/colors`}>
            <li>Color Database</li>
          </NavLink>
          <NavLink to={`/admin/product-order`}>
            <li>Product Oders</li>
          </NavLink>
          <NavLink to={`/admin/color-order`}>
            <li>Color Orders</li>
          </NavLink>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
