import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import OtpVerification from "../pages/OtpVerification";
import ResetPassword from "../pages/ReserPassword";
import Cart from "../pages/Cart";
import Success from "../pages/Success";   // ✅ import
import Cancel from "../pages/Cancel";     // ✅ import

// Admin Pages
import AdminLayout from "../components/admin/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Products from "../pages/admin/Products";
import AddProduct from "../pages/admin/AddProduct";
import EditProduct from "../pages/admin/EditProduct";
import Categories from "../pages/admin/Categories";
import AddCategory from "../pages/admin/AddCategory";
import EditCategory from "../pages/admin/EditCategory";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "otp-verification", element: <OtpVerification /> },
      { path: "reset-password", element: <ResetPassword /> },
      { path: "cart", element: <Cart /> },

      // ✅ Stripe Checkout pages
      { path: "success", element: <Success /> },
      { path: "cancel", element: <Cancel /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />, // Admin Layout
    children: [
      { path: "dashboard", element: <Dashboard /> },
      { path: "products", element: <Products /> },
      { path: "products/add", element: <AddProduct /> },
      { path: "products/edit/:id", element: <EditProduct /> },
      { path: "categories", element: <Categories /> },
      { path: "categories/add", element: <AddCategory /> },
      { path: "categories/edit/:id", element: <EditCategory /> },
    ],
  },
]);

export default router;
