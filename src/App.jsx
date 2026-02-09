import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductList from "./components/ProductList";

import ViewCarts from "./pages/ViewCarts";
import Home from "./pages/Home";
import CartItem from "./pages/CartItem";
import Summary from "./pages/Summary";
import ProductDetails from "./pages/ProductDetails";

const App = () => {
  return (
    <>
      {/* Common Components */}
      <Navbar />
      <Hero />
      <ProductCard />
      <ProductList />

      {/* Route-based Pages */}
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/viewCarts" element={<ViewCarts />} />
        <Route path="/cartItem" element={<CartItem />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/productDetails" element={<ProductDetails />} />

      </Routes>
      <Footer />
    </>
  );
};

export default App;
