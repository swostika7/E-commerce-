import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  createBrowserRouter,
} from "react-router";
import "./index.css";
import App from "./App.jsx";
import Register from "./componet/register/Register.jsx";
import Login from "./componet/login/Login.jsx";
import ProductDis from "./componet/product-category/ProductDis.jsx";
import HomeLayout from "./componet/layouts/HomeLayout.jsx";
import About from "./componet/about/About.jsx";
import Shop from "./componet/shop/Shop.jsx";
import Blog from "./componet/blog/Blog.jsx";
import Cart from "./componet/cart/Cart.jsx";
import Checkout from "./componet/checkout/Checkout.jsx";






ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
        <Route index element={<App />} />
      <Route element={<HomeLayout/>}>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/productdis" element={<ProductDis />} />
        <Route path="/about" element={<About/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/blog" element={<Blog/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/checkout" element={<Checkout/>} /> 
        


      </Route>
    </Routes>
  </BrowserRouter>
);


