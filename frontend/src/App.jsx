import React, { Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "./Components/Navbar";
import Footer from "./Pages/Footer";
import SEO from "./Components/SEO";
import 'react-toastify/dist/ReactToastify.css';
import ScrollToTop from "./Components/ScrollToTop";

// Lazy loaded components for better page speed
const Home = React.lazy(() => import("./Components/Home"));
const AboutUs = React.lazy(() => import("./Pages/AboutUs"));
const Magazine = React.lazy(() => import("./Components/Magazine"));
const Categories = React.lazy(() => import("./Components/Categories"));
const Contribute = React.lazy(() => import("./Components/Contribute"));
const Resources = React.lazy(() => import("./Components/Resources"));
const Contact = React.lazy(() => import("./Components/Contact"));

const Login = React.lazy(() => import("./auth/Login"));
const Signup = React.lazy(() => import("./auth/Signup"));

const App = () => {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/signup" || location.pathname === "/login";

  return (
    <HelmetProvider>
      <SEO />
      <ScrollToTop />
      {!hideLayout && <Navbar />}

      <Suspense fallback={<div className="flex h-screen items-center justify-center text-slate-400">Loading...</div>}>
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
      </Suspense>

      {!hideLayout && <Footer />}
    </HelmetProvider>
  );
};

export default App;