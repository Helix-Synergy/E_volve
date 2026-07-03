import React, { useEffect, useRef, useState } from 'react'
import { Link } from "react-router-dom";
import axios from "axios";
import { FaBook, FaFlask, FaLaptopCode, FaHeartbeat, FaUserGraduate, FaGlobe } from "react-icons/fa";
// import { FaLock, FaStar, FaLightbulb, FaUniversalAccess, FaAward } from "react-icons/fa";
import { FaLock, FaStar, FaLightbulb, FaAward,FaEdit, FaEnvelope } from "react-icons/fa";
import { IoIosTrendingUp, IoMdMail } from "react-icons/io";
/* ─────────────────────────────────────────────
   Floating Particle component
// ───────────────────────────────────────────── */
// const Particle = ({ style }) => (
//   <span
//     style={{
//       position: 'absolute',
//       borderRadius: '50%',
//       pointerEvents: 'none',
//       animation: 'floatUp 8s ease-in-out infinite',
//        zIndex: 0,
//       ...style,
//     }}
//   />
// )

/* ─────────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────────── */
const useReveal = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

/* ─────────────────────────────────────────────
   Typewriter hook
───────────────────────────────────────────── */
const useTypewriter = (words, speed = 80, pause = 1800) => {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const delay = deleting ? speed / 2 : speed

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), pause)
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1))
        setCharIdx(c => c - 1)
      } else {
        setDeleting(false)
        setWordIdx(i => (i + 1) % words.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}

/* ─────────────────────────────────────────────
   Reusable reveal section
───────────────────────────────────────────── */
const RevealSection = ({ children, delay = 0, style = {} }) => {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.85s ease ${delay}ms, transform 0.85s ease ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(48px)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ─────────────────────────────────────────────
   BentoTile Component
───────────────────────────────────────────── */
const BentoTile = ({ s, i }) => {
  const [hovered, setHovered] = React.useState(false)
  
  return (
    <RevealSection delay={i * 100} style={{ 
      gridColumn: s.gridCols, 
      gridRow: s.gridRows,
      height: '100%',
    }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="bento-tile"
        style={{
          background: s.bg,
          borderRadius: '24px',
          padding: '2.5rem 2rem',
          height: '100%',
          minHeight: '260px',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        }}
      >
        {/* Animated Background Gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(135deg, ${s.color}22 0%, transparent 100%)`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.5s ease',
        }} />

        {/* Section Numbering */}
        <div style={{
          position: 'absolute', top: '1.5rem', right: '1.5rem',
          fontSize: '4rem', fontWeight: 900,
          opacity: 0.1, color: '#fff',
          lineHeight: 1,
          fontFamily: "'Inter', sans-serif",
          transition: 'all 0.5s ease',
          transform: hovered ? 'scale(1.2) rotate(-5deg)' : 'scale(1)',
        }}>
          0{i + 1}
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            width: '60px', height: '60px',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '18px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem',
            marginBottom: '1.5rem',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
          }}>
            {s.emoji}
          </div>
          <h3 style={{ 
            color: '#fff', 
            fontWeight: 800, 
            fontSize: '1.4rem', 
            marginBottom: '0.5rem',
            letterSpacing: '-0.01em'
          }}>
            {s.label}
          </h3>
        </div>

        {/* Slide-up Detail */}
        <div style={{
          position: 'relative', zIndex: 2,
          transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
          transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          opacity: hovered ? 1 : 0,
          height: hovered ? 'auto' : '0',
          marginTop: hovered ? '1rem' : '0',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {s.desc}
          </p>
          <div style={{ 
            marginTop: '1.2rem', 
            color: s.color, 
            fontWeight: 700, 
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            Read More <span style={{ fontSize: '1.1rem' }}>→</span>
          </div>
        </div>

        {/* Hover Border Glow */}
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '24px',
          padding: '2px',
          background: `linear-gradient(135deg, ${s.color}, transparent)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: 'none',
        }} />
      </div>
    </RevealSection>
  )
}

const Home = () => {
  const [currentCoverIndex, setCurrentCoverIndex] = useState(0);
  const [coverImages, setCoverImages] = useState([
    "/Images/QuantumChronicles.jpg",
    "/Images/ScienceAndTechnology.jpg"
  ]);

  useEffect(() => {
    const fetchMagazines = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || "https://api.evolvemagazine.online";
        const res = await axios.get(`${API_BASE}/auth/magazines/EVolve`);
        if (Array.isArray(res.data) && res.data.length > 0) {
          const fetchedCovers = res.data.map(mag => {
            if (mag.coverImageUrl) return mag.coverImageUrl;
            if (mag.pdfUrl) return mag.pdfUrl.replace(/\.pdf$/i, '.jpg');
            return null;
          }).filter(Boolean);
          
          if (fetchedCovers.length > 0) {
            setCoverImages(fetchedCovers);
          }
        }
      } catch (error) {
        console.error("Failed to fetch featured magazines", error);
      }
    };
    fetchMagazines();
  }, []);
  
  const handlePrevCover = () => setCurrentCoverIndex(prev => prev === 0 ? coverImages.length - 1 : prev - 1);
  const handleNextCover = () => setCurrentCoverIndex(prev => prev === coverImages.length - 1 ? 0 : prev + 1);

  const typed = useTypewriter([
    'Evolve Your Mind.',
    'Explore the Digital World.',
    'Knowledge Transforms.',
    'Information Empowers.',
  ])

  /* particle seeds */
  const particles = Array.from({ length: 18 }, (_, i) => ({
    width:  `${8 + (i * 7) % 18}px`,
    height: `${8 + (i * 7) % 18}px`,
    left:   `${(i * 13 + 5) % 95}%`,
    top:    `${(i * 17 + 10) % 90}%`,
    background: i % 3 === 0
      ? 'rgba(99,102,241,0.35)'
      : i % 3 === 1
      ? 'rgba(167,139,250,0.3)'
      : 'rgba(255,255,255,0.2)',
    animationDelay: `${(i * 0.45) % 7}s`,
    animationDuration: `${6 + (i * 1.1) % 6}s`,
    filter: 'blur(1px)',
  }))
const bentoSections = [
  {
    icon: <FaBook />,
    label: 'Education & Research',
    color: '#6366f1',
    bg: '#1a1a2e',
    gridCols: 'span 8',
    gridRows: 'span 1',
    desc: 'Expertly curated academic resources, study guides, and the latest in educational research breakthroughs.'
  },
  {
    icon: <FaFlask />,
    label: 'Science',
    color: '#10b981',
    bg: '#16211d',
    gridCols: 'span 4',
    gridRows: 'span 2',
    desc: 'Exploring the frontiers of biology, physics, and environmental science.'
  },
  {
    icon: <FaLaptopCode />,
    label: 'Tech & Trends',
    color: '#3b82f6',
    bg: '#1a1f2e',
    gridCols: 'span 4',
    gridRows: 'span 1',
    desc: 'Your guide to AI, Web3, and the future of digital innovation.'
  },
  {
    icon: <FaHeartbeat />,
    label: 'Health',
    color: '#f59e0b',
    bg: '#241e15',
    gridCols: 'span 4',
    gridRows: 'span 1',
    desc: 'Modern approaches to wellness, nutrition, and mental health.'
  },
  {
    icon: <FaUserGraduate />,
    label: 'Career',
    color: '#8b5cf6',
    bg: '#1e1a2e',
    gridCols: 'span 4',
    gridRows: 'span 1',
    desc: 'Skill-building strategies and career paths for the modern professional.'
  },
  {
    icon: <FaGlobe />,
    label: 'Society',
    color: '#ef4444',
    bg: '#2b1a1a',
    gridCols: 'span 8',
    gridRows: 'span 1',
    desc: 'Understanding the cultural shifts and social movements shaping our world.'
  }
];


  const updates = [
    'Study materials','Practical manuals','Project guidance',
    'Exam tips','Academic articles','Environmental studies',
    'Climate awareness','Emerging technologies','AI & Data Science','Cyber safety',
  ]

  const trending = [
    'Sustainable practices','Digital literacy','Career development',
    'Mental wellness','Nutrition','Fitness',
    'Entrepreneurship','Online learning','Youth voices','Community stories',
  ]

const promises = [
  { icon: <FaLock size={26} color="#c4b5fd" />, label: 'Integrity' },
  { icon: <FaStar size={26} color="#c4b5fd" />, label: 'Quality' },
  { icon: <FaLightbulb size={26}  color="#c4b5fd"/>, label: 'Innovation' },
  { icon: <FaGlobe size={26}  color="#c4b5fd"/>, label: 'Accessibility' },
  { icon: <FaAward size={26} color="#c4b5fd" />, label: 'Excellence' },
];

  return (
    <div style={{ width: '100%', overflowX: 'hidden', fontFamily: "'Inter', sans-serif" }}>

      {/* ── Global keyframes ─────────────────── */}
      <style>{`

        @keyframes floatUp {
          0%,100% { transform: translateY(0) scale(1);   opacity: 0.7; }
          50%      { transform: translateY(-30px) scale(1.15); opacity: 1; }
        }
        @keyframes heroPulse {
          0%,100% { text-shadow: 0 0 30px rgba(167,139,250,0.7), 0 0 60px rgba(99,102,241,0.4); }
          50%      { text-shadow: 0 0 60px rgba(167,139,250,1),   0 0 100px rgba(99,102,241,0.7); }
        }
        @keyframes badgeSlide {
          from { opacity:0; transform:translateX(-20px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes cursorBlink {
          0%,100% { opacity:1; } 50% { opacity:0; }
        }
        @keyframes glowPulse {
          0%,100% { box-shadow: 0 0 20px rgba(99,102,241,0.3); }
          50%      { box-shadow: 0 0 40px rgba(99,102,241,0.7); }
        }
        @keyframes scanLine {
          0%   { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes countUp {
          from { opacity:0; transform:scale(0.5); }
          to   { opacity:1; transform:scale(1); }
        }
        @keyframes spinSlow {
          from { transform:rotate(0deg); }
          to   { transform:rotate(360deg); }
        }
        @keyframes fadeSlideIn {
          from { opacity:0; transform:translateY(30px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes heroBannerKen {
          0%   { transform:scale(1)    translateX(0); }
          50%  { transform:scale(1.06) translateX(-8px); }
          100% { transform:scale(1)    translateX(0); }
        }

        .section-card:hover {
          transform: translateY(-10px) scale(1.03) !important;
          box-shadow: 0 24px 60px rgba(0,0,0,0.18) !important;
        }
        .tag-pill:hover {
          transform: scale(1.08) !important;
        }
        .promise-card:hover {
          transform: translateY(-8px) !important;
          box-shadow: 0 0 30px rgba(99,102,241,0.4) !important;
        }
        .subscribe-btn:hover {
          transform: scale(1.08) !important;
          box-shadow: 0 0 40px rgba(255,255,255,0.5) !important;
        }

        .bento-tile:hover {
          transform: translateY(-10px) !important;
          box-shadow: 0 30px 60px rgba(0,0,0,0.5) !important;
        }

        @media (max-width: 768px) {
          .bento-tile {
            grid-column: span 12 !important;
          }
        }
      `}</style>

      {/* ══════════════════════════════════════
          HERO — Cinematic Banner
      ══════════════════════════════════════ */}
      <section style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#0a0a1a',
      }}>
        {/* Ken-Burns background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/Images/Banner2.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          animation: 'heroBannerKen 18s ease-in-out infinite',
          filter: 'brightness(0.35)',
        }} />

        {/* Dark gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(10,10,40,0.85) 0%, rgba(30,0,60,0.65) 100%)',
        }} />

        {/* Floating particles */}
        {/* {particles.map((p, i) => <Particle key={i} style={p} />)} */}

        {/* Scanning line effect */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
        }} />

        {/* Hero content */}
        <div style={{
          position: 'relative', zIndex: 2,
          textAlign: 'center',
          padding: '2rem',
          maxWidth: '860px',
          animation: 'fadeSlideIn 1.2s ease forwards',
        }}>
   
<br />
<br />
<br />
          {/* Main title */}
          <h1 style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.1,
            marginBottom: '1.2rem',
            animation: 'heroPulse 3s ease-in-out infinite',
            letterSpacing: '-0.02em',
          }}>
            Welcome to{' '}
            <span style={{
              background: 'linear-gradient(90deg, #818cf8, #c084fc, #818cf8)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'shimmer 3s linear infinite',
            }}>
              e‑Volve
            </span>
          </h1>

          {/* Typewriter */}
          <p style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)',
            color: '#c4b5fd',
            fontWeight: 600,
            minHeight: '2.4rem',
            marginBottom: '1.5rem',
          }}>
            {typed}
            <span style={{
              display: 'inline-block',
              width: '2px',
              height: '1.2em',
              background: '#a78bfa',
              marginLeft: '3px',
              verticalAlign: 'middle',
              animation: 'cursorBlink 0.9s step-end infinite',
            }} />
          </p>

          {/* Sub-copy */}
          <p style={{
            textAlign: "justify",
            fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.75,
            maxWidth: '580px',
            
            margin: '0 auto 2.5rem',
          
          }}>
 e-Volve is a modern digital magazine dedicated to spreading knowledge, creativity, and innovation. 
We bring together education, science, environment, technology, careers, and social awareness on 
one dynamic platform. 
Our mission is to help readers evolve intellectually, socially, and professionally in the digital age. 
At e-Volve, we believe: 
Information empowers. Knowledge transforms. Learning evolves. 
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
      <Link to="/about" style={{ textDecoration: "none" }}>
  <button
    className="subscribe-btn"
    style={{
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      color: '#fff',
      border: 'none',
      padding: '14px 36px',
      borderRadius: '999px',
      fontWeight: 700,
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 30px rgba(99,102,241,0.5)',
    }}
  >
    Explore Now
  </button>
</Link>
 <Link to="/about" style={{ textDecoration: "none" }}>
            <button
              className="subscribe-btn"
              style={{
                background: 'transparent',
                color: '#a5b4fc',
                border: '1.5px solid rgba(99,102,241,0.6)',
                padding: '14px 36px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              Learn More
            </button>
            </Link>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '120px',
          background: 'linear-gradient(to top, #ffffff, transparent)',
          pointerEvents: 'none',
        }} />
      </section>

      {/* ══════════════════════════════════════
          EDITORIAL VISION — Minimalist Quote
      ══════════════════════════════════════ */}
      <RevealSection>
        <section style={{ 
          background: '#ffffff', 
          padding: '8rem 2rem', 
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span style={{
              display: 'inline-block',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6366f1',
              marginBottom: '2rem',
              animation: 'badgeSlide 1s ease both'
            }}>
              Our Philosophy
            </span>
            
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
              fontWeight: 500,
              lineHeight: 1.3,
              color: '#1a1b3b',
              marginBottom: '2.5rem',
              fontStyle: 'italic',
              letterSpacing: '-0.01em'
            }}>
              "In a world of constant noise, we curate the essence of progression. 
              Knowledge is not just stored; it is evolved."
            </h2>

            <div style={{ 
              width: '60px', 
              height: '1px', 
              background: '#e2e8f0', 
              margin: '0 auto 2.5rem' 
            }} />

            <p style={{
              fontSize: '1rem',
              color: '#64748b',
              lineHeight: 1.8,
              maxWidth: '600px',
              margin: '0 auto',
              fontWeight: 400
            }}>
              e-Volve is more than a magazine; it's a dynamic ecosystem where science, 
              technology, and education converge to empower the modern intellectual.
            </p>
          </div>

          {/* Subtle decorative background text */}
          <div style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '8rem',
            fontWeight: 900,
            color: '#f8fafc',
            zIndex: -1,
            pointerEvents: 'none',
            userSelect: 'none'
          }}>
            VISION
          </div>
        </section>
      </RevealSection>

      {/* ══════════════════════════════════════
          OUR SECTIONS — Bento Magazine Grid
      ══════════════════════════════════════ */}
      <section
  className="bg-[#0d0d1a] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
  style={{ background: '#0d0d1a', padding: '7rem 2rem', position: 'relative', overflow: 'hidden' }}
>

  {/* Ambient background glow blobs */}
  <div
    className="absolute -top-20 -left-20 w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] rounded-full"
    style={{
      background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
      pointerEvents: 'none',
    }}
  />

  <div
    className="absolute -bottom-16 -right-16 w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full"
    style={{
      background: 'radial-gradient(circle, rgba(167,139,250,0.14) 0%, transparent 70%)',
      pointerEvents: 'none',
    }}
  />

  <RevealSection>
    <div className="text-center mb-12 sm:mb-16">
      
      <span
        className="inline-block text-[10px] sm:text-xs tracking-widest px-4 py-1 rounded-full mb-4"
        style={{
          background: 'rgba(99,102,241,0.15)',
          border: '1px solid rgba(99,102,241,0.4)',
          color: '#a5b4fc',
          fontWeight: 700,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        What We Cover
      </span>

      <h2
        className="text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-3"
        style={{
          color: '#fff',
          lineHeight: 1.15,
        }}
      >
        Our{" "}
        <span
          style={{
            background: 'linear-gradient(90deg, #818cf8, #c084fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Sections
        </span>
      </h2>

      <p className="text-sm sm:text-base max-w-md mx-auto text-gray-400">
        Six worlds of knowledge, one digital destination
      </p>

    </div>
  </RevealSection>

  {/* ── Bento Grid ───────────────────── */}
  <div
    className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4"
    style={{
      maxWidth: '1080px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(12, 1fr)',
      gridTemplateRows: 'auto',
      gap: '1.1rem',
    }}
  >
    {bentoSections.map((s, i) => (
      <BentoTile key={i} s={s} i={i} />
    ))}
  </div>
</section>

      {/* ══════════════════════════════════════
          FEATURED MAGAZINE — Spotlight
      ══════════════════════════════════════ */}
      <RevealSection>
        <section style={{ 
          background: 'linear-gradient(to bottom, #0d0d1a, #1a1a2e)', 
          padding: '6rem 2rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative background element */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at center, rgba(99,102,241,0.05) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <div style={{
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
            position: 'relative',
            zIndex: 2
          }}>
            <div style={{ textAlign: 'left' }}>
              <span style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#818cf8',
                marginBottom: '1rem'
              }}>
                Featured Release
              </span>
              <h2 style={{ 
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', 
                fontWeight: 900, 
                color: '#fff',
                lineHeight: 1.1,
                marginBottom: '1.5rem'
              }}>
                Experience our new <span style={{ 
                  background: 'linear-gradient(90deg, #818cf8, #c084fc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>releases</span>
              </h2>
              <p style={{ 
                fontSize: '1.15rem', 
                color: 'rgba(255,255,255,0.7)', 
                marginBottom: '2.5rem', 
                lineHeight: 1.8 
              }}>
                Our latest issue is now available online. Dive into a seamless, 
                interactive reading experience with deep insights into technology, 
                society, and the evolution of knowledge.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/magazine" style={{ textDecoration: 'none' }}>
                  <button className="subscribe-btn" style={{
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: '#fff',
                    padding: '16px 36px',
                    borderRadius: '14px',
                    fontWeight: 700,
                    fontSize: '1rem',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 10px 30px rgba(99,102,241,0.4)',
                    transition: 'all 0.3s ease'
                  }}>
                    Read Now →
                  </button>
                </Link>
              </div>
            </div>

            <div style={{ position: 'relative', maxWidth: '380px', margin: '0 auto' }}>
              <div style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.1)',
                transform: 'perspective(1000px) rotateY(-5deg)',
                transition: 'all 0.5s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'perspective(1000px) rotateY(-5deg) scale(1)'}
              >
                <img 
                  src={coverImages[currentCoverIndex]} 
                  alt={`Magazine Issue ${currentCoverIndex + 1}`} 
                  style={{ width: '100%', height: 'auto', display: 'block', transition: 'all 0.5s ease' }}
                />
                
                {/* Carousel Controls */}
                <button 
                  onClick={handlePrevCover}
                  style={{
                    position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%',
                    width: '40px', height: '40px', fontSize: '1.2rem', cursor: 'pointer', zIndex: 10
                  }}
                >
                  &#8592;
                </button>
                <button 
                  onClick={handleNextCover}
                  style={{
                    position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%',
                    width: '40px', height: '40px', fontSize: '1.2rem', cursor: 'pointer', zIndex: 10
                  }}
                >
                  &#8594;
                </button>
              </div>
              {/* Glow effect behind image */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80%',
                height: '80%',
                background: '#6366f1',
                filter: 'blur(80px)',
                opacity: 0.2,
                zIndex: -1
              }} />
            </div>
          </div>
        </section>
      </RevealSection>


      {/* ══════════════════════════════════════
          LATEST UPDATES — Animated tag pills
      ══════════════════════════════════════ */}
      <section style={{ background: '#fff', padding: '6rem 2rem' }}>
        <RevealSection>
          <h2 style={{
            textAlign: 'center',
            fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
            fontWeight: 800,
            color: '#1e1b4b',
            marginBottom: '0.6rem',
          }}>
            Latest Updates
          </h2>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '3rem' }}>
            Fresh content, always evolving
          </p>
        </RevealSection>

        <div style={{
          maxWidth: '860px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.9rem',
          justifyContent: 'center',
        }}>
          {updates.map((item, i) => (
            <RevealSection key={i} delay={i * 60} style={{ display: 'inline-block' }}>
              <span
                className="tag-pill"
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, #eef2ff, #e0e7ff)',
                  color: '#4338ca',
                  border: '1px solid #c7d2fe',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {item}
              </span>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          TRENDING — Emerald pills
      ══════════════════════════════════════ */}
      <section style={{ 
        background: 'linear-gradient(135deg, #f0fdf4, #ecfdf5)',
        padding: '6rem 2rem',
      }}>
        <RevealSection>
       <h2
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
    fontWeight: 800,
    color: "#064e3b",
    marginBottom: "0.6rem",
  }}
>
  <IoIosTrendingUp size={50} />
  Trending Topics
</h2>
          <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '3rem' }}>
            What the world is talking about right now
          </p>
        </RevealSection>

        <div style={{
          maxWidth: '860px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.9rem',
          justifyContent: 'center',
        }}>
          {trending.map((item, i) => (
            <RevealSection key={i} delay={i * 60} style={{ display: 'inline-block' }}>
              <span
                className="tag-pill"
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                  color: '#065f46',
                  border: '1px solid #6ee7b7',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {item}
              </span>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          EDITOR'S PICK — Our Promise
      ══════════════════════════════════════ */}
      <section style={{ background: '#fff', padding: '6rem 2rem' }}>
        <RevealSection>
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
            borderRadius: '28px',
            padding: '4rem 2.5rem',
            boxShadow: '0 30px 80px rgba(99,102,241,0.3)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative ring */}
            <div style={{
              position: 'absolute', top: '-60px', right: '-60px',
              width: '220px', height: '220px',
              borderRadius: '50%',
              border: '2px solid rgba(99,102,241,0.3)',
              animation: 'spinSlow 20s linear infinite',
            }} />
            <div style={{
              position: 'absolute', bottom: '-40px', left: '-40px',
              width: '160px', height: '160px',
              borderRadius: '50%',
              border: '2px solid rgba(167,139,250,0.25)',
              animation: 'spinSlow 15s linear infinite reverse',
            }} />

         <p
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center", // remove this if you want left alignment
    gap: "6px",
    color: "#a5b4fc",
    fontSize: "0.8rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    fontWeight: 600,
    marginBottom: "1rem",
  }}
>
  <FaEdit size={20} />
  Editor's Pick
</p>

            <h2 style={{
              color: '#fff',
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              fontWeight: 800,
              marginBottom: '0.6rem',
            }}>
              Our Promise to You
            </h2>

            <p style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: '1rem', lineHeight: 1.7,
              marginBottom: '2.5rem',
            }}>
              Information empowers. Knowledge transforms. Learning evolves.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '1rem',
            }}>
              {promises.map((p, i) => (
                <div
                  key={i}
                  className="promise-card"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(99,102,241,0.3)',
                    borderRadius: '14px',
                    padding: '1.2rem 0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    animation: `countUp 0.7s ease ${i * 0.12}s both`,
                  }}
                >
<div
  style={{
    fontSize: "1.6rem",
    marginBottom: "0.4rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  {p.icon}
</div>
                  <div style={{ color: '#c4b5fd', fontWeight: 700, fontSize: '0.9rem' }}>{p.label}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ══════════════════════════════════════
          SUBSCRIBE CTA
      ══════════════════════════════════════ */}
      <RevealSection>
        <section style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
          padding: '7rem 2rem',
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
        }}>
          {/* Background shimmer */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.08) 0%, transparent 60%), radial-gradient(circle at 70% 50%, rgba(255,255,255,0.06) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <p
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center", // remove if you want left alignment
    gap: "6px",
    color: "rgba(255,255,255,0.7)",
    fontSize: "0.8rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    fontWeight: 600,
    marginBottom: "1rem",
  }}
>
  <FaEnvelope size={14} />
  Stay Connected
</p>
            <h2 style={{
              color: '#fff',
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 900,
              lineHeight: 1.15,
              marginBottom: '1.2rem',
            }}>
              Subscribe to e‑Volve
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '1.05rem',
              lineHeight: 1.65,
              marginBottom: '2.5rem',
            }}>
              We are happy to hear from you!<br />
              <br />
<a
  href="mailto:evolvemagazineonline@gmail.com"
  style={{
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    textDecoration: "none"
  }}
>
  <IoMdMail size={14} />
  evolvemagazineonline@gmail.com
</a>
 


            </p>
          
        <Link to="/contact" style={{ textDecoration: "none" }}>
  <button
    className="subscribe-btn"
    style={{
      background: 'white',
      color: '#6366f1',
      border: 'none',
      padding: '16px 44px',
      borderRadius: '999px',
      fontWeight: 800,
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      letterSpacing: '0.03em',
    }}
  >
    Subscribe Now →
  </button>
</Link>
          </div>
        </section>
      </RevealSection>

    </div>
  )
}

export default Home