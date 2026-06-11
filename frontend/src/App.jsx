import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Pages/Footer";

import Home from "./Components/Home";
import AboutUs from "./Pages/AboutUs";
import Magazine from "./Components/Magazine";
import Categories from "./Components/Categories";
import Contribute from "./Components/Contribute";
import Resources from "./Components/Resources";
import Contact from "./Components/Contact";

import Login from "./auth/Login";
import Signup from "./auth/Signup";
import 'react-toastify/dist/ReactToastify.css';
import ScrollToTop from "./Components/ScrollToTop";

const App = () => {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/signup" || location.pathname === "/login";

  return (
    <>
      <ScrollToTop />
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/magazine" element={<Magazine />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/contribute" element={<Contribute />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

export default App;