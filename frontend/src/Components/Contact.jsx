import { 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaGlobe, 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube,
  FaRedditAlien,
  FaShieldAlt 
} from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center px-4 py-10 pt-20 overflow-hidden">
      <div className="w-full max-w-6xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-6 sm:p-10 lg:p-16">
        
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 animate-fade-in">
          📩 Contact Us
        </h1>

        <p className="text-center text-gray-300 mb-12 animate-fade-in delay-200">
          We are happy to hear from you!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Side */}
          <div className="space-y-6 animate-slide-left">
            <div className="group bg-white/10 p-5 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]">
              <p className="flex items-center gap-3 text-lg">
                <FaMapMarkerAlt className="text-cyan-400 group-hover:scale-110 transition" />
                <span className="font-semibold">Address:</span>
              </p>
              <p className="text-gray-300 ml-7">
               Mahaveer Radiance Near Madhapur Metro Station,CBI Colony,Hyderabad,Telangana 500081
              </p>
            </div>

            <div className="group bg-white/10 p-5 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]">
              <p className="flex items-center gap-3 text-lg">
                <FaEnvelope className="text-pink-400 group-hover:scale-110 transition" />
                <span className="font-semibold">Email:</span>
              </p>
              <p className="text-gray-300 ml-7">
evolvemagazineonline@gmail.com</p>
            </div>

            <div className="group bg-white/10 p-5 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]">
              <p className="flex items-center gap-3 text-lg">
                <FaPhoneAlt className="text-green-400 group-hover:scale-110 transition" />
                <span className="font-semibold">Phone:</span>
              </p>
              <p className="text-gray-300 ml-7">+91 7075-782-798</p>
            </div>

            {/* <div className="group bg-white/10 p-5 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]">
              <p className="flex items-center gap-3 text-lg">
                <FaGlobe className="text-blue-400 group-hover:scale-110 transition" />
                <span className="font-semibold">Website:</span>
              </p>
              <p className="text-gray-300 ml-7">www.evolve-magazine.com</p>
            </div> */}
          </div>

          {/* Right Side */}
          <div className="space-y-6 animate-slide-right">
            <div className="group bg-white/10 p-5 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]">
              <p className="flex items-center gap-3 text-lg mb-4">
                <span className="font-semibold">Connect with us:</span>
              </p>
              <div className="flex flex-wrap gap-4 ml-2">
                {[
                  { icon: FaXTwitter, href: "https://x.com/HelixeScroll", color: "hover:text-white", label: "X" },
                  { icon: FaFacebookF, href: "https://www.facebook.com/profile.php?id=61583054006908", color: "hover:text-blue-500", label: "Facebook" },
                  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/evolve-magazine-9328293b4/", color: "hover:text-blue-400", label: "LinkedIn" },
                  { icon: FaInstagram, href: "https://www.instagram.com/evolvemagazineofficial/", color: "hover:text-pink-500", label: "Instagram" },
                  { icon: FaRedditAlien, href: "https://www.reddit.com/user/evolvemagazineoffici/", color: "hover:text-orange-600", label: "Reddit" },
                  { icon: FaYoutube, href: "https://www.youtube.com/@evolvemagazineofficial", color: "hover:text-red-600", label: "YouTube" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-2xl text-gray-400 transition-all duration-300 transform hover:scale-125 ${social.color}`}
                    title={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="group bg-white/10 p-5 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-[1.02]">
              <p className="flex items-center gap-3 text-lg mb-3">
                <FaShieldAlt className="text-emerald-400 group-hover:scale-110 transition" />
                <span className="font-semibold">Privacy Policy (Short Version)</span>
              </p>
              <ul className="text-gray-300 list-disc list-inside space-y-1 ml-6">
                <li>We do not sell user data</li>
                <li>We use cookies for better experience</li>
                <li>We protect personal information</li>
                <li>Secure browsing guaranteed</li>
              </ul>
              <p className="text-gray-400 mt-3 text-sm ml-6">
                Full policy available on request.
              </p>
            </div>
          </div>

        </div>

        {/* CONTACT LINKS SECTION */}
        {/* <div className="mt-14 pt-10 border-t border-white/10 text-center animate-fade-in delay-300">
          <h2 className="text-2xl font-bold mb-6 tracking-wide">
            📩 CONTACT
          </h2>

          {/* <div className="flex flex-wrap justify-center gap-4">
            {["Contact Us", "Feedback", "Support", "FAQs", "Office Address"].map((item, i) => (
              <span
                key={i}
                className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 text-sm font-semibold cursor-pointer hover:scale-105"
              >
                {item}
              </span>
            ))}
          </div> */}
        {/* </div> */} 

        {/* <p className="text-center text-gray-500 mt-12 text-sm animate-fade-in delay-500">
          © 2026 e-Volve Digital Magazine. All rights reserved.
        </p> */}

      </div>
    </div>
  )
}

export default Contact