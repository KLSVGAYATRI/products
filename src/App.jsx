import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./pages/Cart";

import "./index.css";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/cart" element={<Cart />} />


      <Route
        path="/login"
        element={<Login setIsLoggedIn={setIsLoggedIn} />}
      />

      <Route
        path="/products"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Products setIsLoggedIn={setIsLoggedIn} />
          </ProtectedRoute>
        }
      />

      {/* THIS ROUTE IS REQUIRED */}
      <Route
        path="/products/:id"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <ProductDetails />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
