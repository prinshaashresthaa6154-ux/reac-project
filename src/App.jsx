import { BrowserRouter, Routes, Route } from "react-router";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AdminLayout from "./components/backend/AdminLayout";
import Dashboard from "./pages/backend/Dashboard";
import Users from "./pages/backend/Users";
import Products from "./pages/backend/Products";
import AdminLogin from "./pages/backend/AdminLogin";
import UserForm from "./components/backend/UserForm";
import ProductForm from "./components/backend/ProductForm";
import UserLayout from "./components/frontend/UserLayout";
import UserLogin from "./pages/frontend/UserLogin";
import UserRegister from "./pages/frontend/UserRegister";
import UserProfile from "./components/frontend/UserProfile";
import ProfilePage from "./pages/frontend/ProfilePage";
import Home from "./pages/frontend/Home";
import ContactForm from "./components/frontend/ContactForm";
import Color from "./pages/frontend/Color";
import ProfileSecurity from "./pages/frontend/ProfileSecurity";
import ProductPage from "./pages/frontend/ProductPage";
import Colors from "./pages/backend/Colors";
import ColorForm from "./components/backend/ColorForm";
import Cart from "./pages/frontend/Cart";
import ProtectedRoute from "./provider/frontend/ProtectedRoute";
import ColorCart from "./pages/frontend/ColorCart";
import AdminProductOrders from "./pages/backend/AdminProductOrders";
import AdminColorOrders from "./pages/backend/AdminColorOrders";
import UserOrders from "./pages/frontend/UserOders";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/color" element={<Color />} />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cart-color"
              element={
                <ProtectedRoute>
                  <ColorCart />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<UserLogin />} />
            <Route path="/register" element={<UserRegister />} />
          </Route>

          <Route path="/profile/:id" element={<UserProfile />}>
            <Route index element={<ProfilePage />} />
            <Route path="/profile/:id/security" element={<ProfileSecurity />} />
            <Route path="/profile/:id/orders" element={<UserOrders />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />

            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/users/add" element={<UserForm />} />
            <Route path="/admin/users/edit/:id" element={<UserForm />} />

            <Route path="/admin/products" element={<Products />} />
            <Route path="/admin/products/add" element={<ProductForm />} />
            <Route path="/admin/products/edit/:id" element={<ProductForm />} />

            <Route path="/admin/colors" element={<Colors />} />
            <Route path="/admin/colors/add" element={<ColorForm />} />
            <Route path="/admin/colors/edit/:id" element={<ColorForm />} />

            <Route
              path="/admin/product-order"
              element={<AdminProductOrders />}
            />
            <Route path="/admin/color-order" element={<AdminColorOrders />} />
          </Route>
          <Route path="/admin-login" element={<AdminLogin />} />
        </Routes>
      </BrowserRouter>

      <ToastContainer />
    </>
  );
};
export default App;
