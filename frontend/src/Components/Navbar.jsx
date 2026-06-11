import { NavLink, useLocation } from "react-router-dom";
import {
  Home,
  Info,
  BookOpen,
  Grid3X3,
  PenLine,
  FolderOpen,
  Mail,
  LogIn,
  Menu,
  X,
  Zap,
  Users,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import axios from "axios";

const navItems = [
  { name: "Home", to: "/", icon: Home },
  { name: "About", to: "/about", icon: Info },
  { name: "Magazine", to: "/magazine", icon: BookOpen },
  { name: "Categories", to: "/categories", icon: Grid3X3 },
  { name: "Contribute", to: "/contribute", icon: PenLine },
  { name: "Resources", to: "/resources", icon: FolderOpen },
  { name: "Contact", to: "/contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sticky, setSticky] = useState(false);
  const location = useLocation();
  const bannerRef = useRef(null);

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname !== "/") {
        setScrolled(true);
        setSticky(true);
        return;
      }
      const bannerHeight = bannerRef.current?.offsetHeight || 300;
      const scrollY = window.scrollY;

      setScrolled(scrollY > 20);
      setSticky(scrollY > bannerHeight - 70);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <>
<div className="bg-purple-600 text-white py-2 overflow-hidden">
  <div
    className="flex whitespace-nowrap text-sm font-medium"
    style={{
      animation: "ticker 35s linear infinite"
    }}
  >
    <div className="flex shrink-0 min-w-full justify-around">
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
    </div>

    <div className="flex shrink-0 min-w-full justify-around">
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
      <span>• e-volve Digital Magazine</span>
    </div>
  </div>

  <style>
    {`
      @keyframes ticker {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(-100%);
        }
      }
    `}
  </style>
</div>
      {/* Banner - Only show on Home page */}
      {location.pathname === "/" && (
        <div ref={bannerRef} className="banner">
          <img src="/Images/Banner1.jpg" alt="HomePageImage" />
        </div>
      )}

  <style>{`
  * { box-sizing: border-box; font-family: Inter, sans-serif; }

  .navbar-root {
    position: absolute;
    left: 0;
    right: 0;
    z-index: 1000;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .banner {
    width: 100%;
    height: 500px;
    overflow: hidden;
  }

  .banner img {
    width: 100%;
    height: 500px;
    object-fit: cover;
    display: block;
  }

  .navbar-root.sticky {
    position: fixed;
    top: 0;
    animation: slideDown 0.35s ease;
  }

  @keyframes slideDown {
    from { transform: translateY(-100%); }
    to { transform: translateY(0); }
  }

  .navbar-root.scrolled {
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(0,0,0,0.06);
    box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  }

  .navbar-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 24px;
    height: 90px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* ===== BRAND SECTION ===== */

  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
  }

  /* Remove gradient box */
  .brand-icon {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .brand-icon img {
    height: 122px;
    width: auto;
    object-fit: contain;
  }

  .brand div {
    display: flex;
    flex-direction: column;
    justify-content: center;
    line-height: 1.1;
  }

  .brand-text:first-child {
    font-weight: 700;
    font-size: 18px;
    color: #111827;
  }

  .brand-text:last-child {
    font-size: 13px;
    color: #6b7280;
    font-weight: 500;
  }

  /* ===== NAV LINKS ===== */

  .desktop-nav {
    display: flex;
    gap: 6px;
  }

  @media (max-width: 1023px) {
    .desktop-nav { display: none; }
  }

  .nav-link {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 10px;
    font-size: 15px;
    color: #374151;
    text-decoration: none;
    transition: 0.3s;
  }

  .nav-link:hover {
    background: rgba(0,0,0,0.05);
  }

  .nav-link.active {
    background: rgba(79,70,229,0.1);
    color: #4f46e5;
    font-weight: 600;
  }

  /* ===== LOGIN BUTTON ===== */

  .login-btn {
    margin-left: 12px;
    padding: 9px 20px;
    border-radius: 12px;
    color: white;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    text-decoration: none;
    display: flex;
    gap: 6px;
    align-items: center;
    transition: 0.3s;
  }

  .login-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(99,102,241,0.3);
  }

  /* ===== MOBILE MENU ===== */

  .hamburger {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
  }

  @media (max-width: 1023px) {
    .hamburger { display: flex; }
  }

`}</style>

      <nav className={`navbar-root ${scrolled ? "scrolled" : ""} ${sticky ? "sticky" : ""}`}>

        <div className="navbar-inner">
       
          <NavLink to="/" className="brand">
<div className="brand-icon">
  <img 
    src="/Images/e_volve.png" 
    alt="Logo"
    className="w-64 md:w-80 lg:w-96 xl:full h-full transition-all duration-300"
  />
</div>
            <div>
{/* <h3 className="text-2xl font-extrabold bg-gradient-to-r from-[#A385F9] to-purple-600 bg-clip-text text-transparent">
  e-Volve
</h3> */}
             
              {/* <span className="brand-text">Digital Maganize</span> */}
            </div>
          </NavLink>

          <div className="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.name} to={item.to} className="nav-link">
                  <Icon size={16} />
                  {item.name}
                </NavLink>
              );
            })}

            <a
  href="tel:+917075782798"
  className="flex items-center gap-3 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition ml-2"
>

  +91 7075-782-798
</a>
            <NavLink to="/login" className="login-btn ml-2" >
              <LogIn size={16} />
              Login
            </NavLink>
          

          </div>

          <button className="hamburger" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
{/* ===== MOBILE MENU (TAILWIND) ===== */}
{open && (
  <div className="fixed top-[90px] left-0 w-full bg-white shadow-xl z-[999] px-6 py-6 flex flex-col gap-4 animate-slide-down">
    
    {navItems.map((item) => {
      const Icon = item.icon;
      return (
        <NavLink
          key={item.name}
          to={item.to}
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100 transition"
        >
          <Icon size={18} />
          <span className="text-base">{item.name}</span>
        </NavLink>
      );
    })}

    {/* Phone */}
    <a
      href="tel:+917075782798"
      onClick={() => setOpen(false)}
      className="flex items-center gap-3 p-3 rounded-lg bg-gray-100 text-gray-800 font-medium"
    >
      <Phone size={18} />
      +91 7075-782-798
    </a>

    {/* Login Button */}
    <NavLink
      to="/login"
      onClick={() => setOpen(false)}
      className="flex items-center justify-center gap-2 mt-2 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-indigo-500 to-purple-600"
    >
      <LogIn size={18} />
      Login
    </NavLink>
  </div>
)}
    </>
  );
}