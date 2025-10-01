import React from "react";
import { Routes, Route } from "react-router-dom";
import HomeWrapper from "./pages/HomeWrapper";
import ProductDetail from "./pages/ProductDetail";
import ProductsList from "./pages/ProductsList";
import Merch from "./pages/Merch";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import PrivateRoute from "./Components/PrivateRoute";
import FakeStoreProductsList from "./Components/ProductsList";

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeWrapper />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/products" element={<ProductsList />} />
      <Route path="/fakestore" element={<FakeStoreProductsList />} />
      <Route path="/merch" element={<Merch />} />
      <Route path="/login" element={<Login />} />
      <Route 
        path="/profile" 
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } 
      />
    </Routes>
  );
};

export default AppRouter;
