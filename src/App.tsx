import { useEffect } from "react";
import "./App.css";
import "./assets/style.css";
import "./assets/responsive.css";
import "./assets/register.css";

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Content from "./components/Content";
import BackToTopButton from "./components/BackToTopButton";
import Login from "./components/Login";
import Register from "./components/Register";
import ShoppingCart from "./components/ShoppingCart";
import HotProduct from "./components/HotProduct";
import ListPhones from "./components/ListPhones";
import ListLaptop from "./components/ListLaptop";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  useEffect(() => {
    document.title = "Shop SmartPhone";
  }, []);

  return (
    <Router>
      <Header />
      <Routes>
        
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Content />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <ShoppingCart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hot-products"
          element={
            <ProtectedRoute>
              <HotProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="/phones"
          element={
            <ProtectedRoute>
              <ListPhones />
            </ProtectedRoute>
          }
        />
        <Route
          path="/laptops"
          element={
            <ProtectedRoute>
              <ListLaptop />
            </ProtectedRoute>
          }
        />
      </Routes>
      <BackToTopButton />
    </Router>
  );
}

export default App;
