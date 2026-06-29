import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaRedditAlien,
  FaYoutube,
  FaInstagram,
  FaEye,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  const [visitorCount, setVisitorCount] = useState(null);

  useEffect(() => {
    const fetchVisitorCount = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const hasVisited = sessionStorage.getItem("hasVisited");
        
        let res;
        if (!hasVisited) {
          // First time this session, increment
          res = await axios.get(`${API_BASE}/api/visitors/increment`);
          sessionStorage.setItem("hasVisited", "true");
        } else {
          // Already visited, just fetch current count
          res = await axios.get(`${API_BASE}/api/visitors`);
        }
        
        setVisitorCount(res.data.count);
      } catch (err) {
        console.error("Failed to fetch visitor count", err);
      }
    };
    fetchVisitorCount();
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-300">
      {/* ===== Main Footer ===== */}
      <div className="mx-auto max-w-7xl px-6 py-20 ">
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* ===== Brand Section ===== */}
          <div>
            <img
              src="/Images/FooterLogo.png"
              alt="e-Volve Logo"
              className="h-46 w-64 object-contain ml-[-40px] mt-[-20px]"
            />

            <p className="mt-6 text-sm text-slate-400 leading-relaxed max-w-sm ml-[20px]">
              Learn. Grow. Lead.
            </p>

            <p className="mt-2 text-sm text-slate-400 italic ml-[20px]">
              Evolving Knowledge for a Better Tomorrow.
            </p>
          </div>

          {/* ===== Explore Section ===== */}
          <div>
            <h4 className="mb-6 text-white font-semibold text-lg">Explore</h4>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="/magazine" className="transition hover:text-white">
                  Magazine
                </a>
              </li>
              <li>
                <a href="/about" className="transition hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="/categories" className="transition hover:text-white">
                  All Categories
                </a>
              </li>
              <li>
                <a href="/resources" className="transition hover:text-white">
                  Resources
                </a>
              </li>
              <li>
                <a href="/contribute" className="transition hover:text-white">
                  Contribute
                </a>
              </li>
              <li>
                <a href="/contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* ===== Contact / Office Section ===== */}
          <div className="text-gray-300">
            <h4 className="mb-6 text-white font-semibold text-lg text-center lg:text-left  ml-[-240px] sm:pl-6 lg:ml-[-80px]">
              Get In Touch
            </h4>

            <ul className="space-y-5 text-sm pl-0 sm:pl-6 lg:ml-[-80px]">
              {/* WhatsApp */}
              <li className="flex items-start gap-4">
                <FaWhatsapp className="text-green-400 text-xl mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <p className="font-medium text-white">WhatsApp</p>
                  <a
                    href="https://wa.me/917075782798"
                    className="transition hover:text-white"
                  >
                    +91 7075-782-798
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-4">
                <FaEnvelope className="text-blue-400 text-lg mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <p className="font-medium text-white">Email</p>
                  <a
                    href="mailto:evolvemagazineonline@gmail.com"
                    className="transition hover:text-white break-all"
                  >
                    evolvemagazineonline@gmail.com
                  </a>
                </div>
              </li>

              {/* Address */}
              <li className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-red-400 text-lg mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <p className="font-medium text-white">Office Address</p>
                  <p className="leading-relaxed text-gray-400">
                    Mahaveer Radiance
                    <br />
                    Near Madhapur Metro Station,
                    <br />
                    CBI Colony, Hyderabad,
                    <br />
                    Telangana 500081
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* ===== Social Section ===== */}
          <div>
            <h4 className="mb-6 text-white font-semibold text-lg">Follow Us</h4>

            <div className="flex flex-wrap items-center gap-4">
              {/* X (Twitter) */}
              <a
                href="https://x.com/HelixeScroll"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 transition duration-300 hover:bg-black hover:scale-110"
                aria-label="X"
              >
                <FaXTwitter className="text-lg text-slate-300 transition group-hover:text-white" />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/profile.php?id=61583054006908"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 transition duration-300 hover:bg-blue-600 hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-lg text-slate-300 transition group-hover:text-white" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/evolve-magazine-9328293b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 transition duration-300 hover:bg-blue-700 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-lg text-slate-300 transition group-hover:text-white" />
              </a>

              {/* Reddit */}
              <a
                href="https://www.reddit.com/user/evolvemagazineoffici/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 transition duration-300 hover:bg-orange-600 hover:scale-110"
                aria-label="Reddit"
              >
                <FaRedditAlien className="text-lg text-slate-300 transition group-hover:text-white" />
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@evolvemagazineofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 transition duration-300 hover:bg-red-600 hover:scale-110"
                aria-label="YouTube"
              >
                <FaYoutube className="text-lg text-slate-300 transition group-hover:text-white" />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/evolvemagazineofficial/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 transition duration-300 hover:bg-pink-600 hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg text-slate-300 transition group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Bottom Bar ===== */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} e-Volve. All rights reserved.</p>

          <div className="flex items-center gap-2 text-slate-300 bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 transition-colors shadow-inner" title="Total Website Visitors">
            <FaEye className="text-indigo-400 text-lg" />
            <span className="font-bold text-white text-base tracking-wide">{visitorCount ? visitorCount.toLocaleString() : "..."}</span> 
            <span className="font-medium text-slate-400 tracking-wide uppercase text-xs ml-1">Total Visitors</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
