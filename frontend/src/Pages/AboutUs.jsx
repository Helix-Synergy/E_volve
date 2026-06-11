import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen, Target, Newspaper, FlaskConical, Cpu, Leaf,
  GraduationCap, Globe, PenLine, Users, Handshake, BarChart3,
  CheckCircle2, ArrowRight, Sparkles, Zap, Mail, Quote
} from "lucide-react";
import {Link} from "react-router-dom"
/* ── Enhanced Scroll-reveal hook ────────────────────────────────── */
function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      options
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, isVisible };
}

/* ── Reveal Wrapper Component ───────────────────────────────────── */
function Reveal({ children, delay = 0, direction = "up", distance = 40 }) {
  const { ref, isVisible } = useReveal();
  
  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "up": return `translateY(${distance}px)`;
        case "down": return `translateY(-${distance}px)`;
        case "left": return `translateX(${distance}px)`;
        case "right": return `translateX(-${distance}px)`;
        case "zoom": return `scale(0.95)`;
        default: return `translateY(${distance}px)`;
      }
    }
    return "translate(0) scale(1)";
  };

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        height: '100%',
      }}
    >
      {children}
    </div>
  );
}

/* ── Responsive Device Hook ─────────────────────────────────────── */
function useDevice() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return {
    isPhone: width < 640,
    isTablet: width >= 640 && width < 1024,
    isLaptop: width >= 1024,
  };
}

/* ── Premium Divider Component ─────────────────────────────────── */
function Divider({ label, color = "#6366f1" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, margin: "100px 0 60px" }}>
      <div style={{ height: 1, flex: 1, background: "linear-gradient(to right, transparent, rgba(0,0,0,0.1), transparent)" }} />
      <span style={{ 
        fontSize: 12, 
        fontWeight: 800, 
        color: color, 
        letterSpacing: "4px", 
        textTransform: "uppercase",
        background: "rgba(0,0,0,0.03)",
        padding: "8px 20px",
        borderRadius: "20px"
      }}>
        {label}
      </span>
      <div style={{ height: 1, flex: 1, background: "linear-gradient(to left, transparent, rgba(0,0,0,0.1), transparent)" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
const AboutUs = () => {
  const { isPhone, isTablet, isLaptop } = useDevice();

  const themes = {
    primary: "#1a1b3b",
    accent: "#6366f1",
    softAccent: "#c7d2fe",
    textMuted: "#64748b",
    glassBg: "rgba(255, 255, 255, 0.7)",
  };

  return (
    <main style={{ 
      fontFamily: "'Inter', system-ui, sans-serif", 
      background: "#ffffff", 
      minHeight: "100vh",
      color: themes.primary,
      overflowX: "hidden"
    }}>
      {/* Global CSS for animations and fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        
        .editorial-title {
          font-family: 'Playfair Display', serif;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .glass-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
          border-color: rgba(99, 102, 241, 0.3);
        }

        .bento-item {
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .bento-item:hover {
          transform: scale(1.02);
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        .floating-element {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>


      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 120px", position: "relative", zIndex: 1 }}>

        {/* ── HERO SECTION ────────────────────────────────────────── */}
        <section style={{ padding: isPhone ? "80px 0 60px" : "120px 0 100px", textAlign: "center" }}>
          <Reveal direction="down">
            <div style={{ 
              display: "inline-block", 
              padding: "6px 16px", 
              borderRadius: "40px", 
              background: "rgba(99, 102, 241, 0.05)", 
              color: themes.accent,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "2px",
              marginBottom: "24px",
              border: "1px solid rgba(99, 102, 241, 0.1)"
            }}>
              {/* ESTABLISHED 2024 */}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="editorial-title" style={{ 
              fontSize: "clamp(2.5rem, 8vw, 6rem)", 
              fontWeight: 700,
              marginBottom: "32px",
              maxWidth: "1000px",
              margin: "0 auto 32px"
            }}>
              Defining the Future of <br/>
              <span style={{ fontStyle: "italic", color: themes.accent }}>Digital Knowledge</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p style={{ 
              maxWidth: 700, 
              margin: "0 auto 60px", 
              fontSize: "clamp(1rem, 2vw, 1.25rem)", 
              color: themes.textMuted, 
              lineHeight: 1.8,
              fontWeight: 400,
              textAlign: "justify",

            }}>
       e-Volve is an independent digital magazine founded with the vision of creating a reliable and 
inspiring knowledge platform for students, educators, researchers, and lifelong learners. 
We aim to bridge the gap between academic knowledge and real-world applications through well-
researched, engaging, and accessible content.
            </p>
          </Reveal>
        </section>

{/* ── PLATFORM PROMOTES ─────────────────────────────────────── */}
<Divider label="What We Promote" />

<div
  style={{
    display: "grid",
    gridTemplateColumns: isPhone
      ? "1fr"
      : isTablet
      ? "repeat(2, 1fr)"
      : "repeat(3, 1fr)",
    gap: "24px",
    marginTop: "40px",
  }}
>
  {[
    {
      title: "Scientific Thinking",
      desc: "Encouraging curiosity, logic, and evidence-based reasoning.",
      icon: FlaskConical,
      color: "#6366f1",
    },
    {
      title: "Environmental Awareness",
      desc: "Promoting care for climate, ecology, and sustainability.",
      icon: Leaf,
      color: "#10b981",
    },
    {
      title: "Digital Literacy",
      desc: "Building smart, safe, and ethical use of digital tools.",
      icon: Cpu,
      color: "#f59e0b",
    },
    {
      title: "Career Development",
      desc: "Guiding students toward skills, growth, and opportunities.",
      icon: GraduationCap,
      color: "#ec4899",
    },
    {
      title: "Social Responsibility",
      desc: "Inspiring youth to create positive social impact.",
      icon: Globe,
      color: "#8b5cf6",
    },
  ].map((item, idx) => (
    <Reveal key={idx} delay={idx * 80} direction="up" distance={24}>
      <div
        className="glass-card"
        style={{
          padding: "32px",
          borderRadius: "28px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          minHeight: "220px",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: `${item.color}15`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: item.color,
          }}
        >
          <item.icon size={26} />
        </div>

        <h3 style={{ fontSize: "1.3rem", fontWeight: 800 }}>
          {item.title}
        </h3>

        <p
          style={{
            fontSize: "1rem",
            lineHeight: 1.6,
            color: themes.textMuted,
          }}
        >
          {item.desc}
        </p>
      </div>
    </Reveal>
  ))}
</div>

        {/* ── VISION & MISSION: EDITORIAL LAYOUT ─────────────────── */}
        <Divider label="Vision & Mission" />

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: isLaptop ? "1fr 1fr" : "1fr", 
          gap: "80px", 
          alignItems: "start",
          marginTop: "40px"
        }}>
          {/* Vision Side */}
          <Reveal direction="left">
            <div style={{ position: "relative" }}>
              <div style={{ 
                position: "absolute", 
                top: "-40px", 
                left: "-20px", 
                fontSize: "120px", 
                color: "rgba(0,0,0,0.03)", 
                fontWeight: 900,
                zIndex: -1 
              }}>01</div>
              <Quote size={40} color={themes.accent} style={{ marginBottom: "24px", opacity: 0.5 }} />
              <h2 className="editorial-title" style={{ fontSize: "3rem", marginBottom: "32px" }}>The Vision</h2>
              <p style={{ 
                fontSize: "1.8rem", 
                lineHeight: 1.4, 
                fontWeight: 400, 
                color: themes.primary,
                fontStyle: "italic",
                borderLeft: `4px solid ${themes.accent}`,
                paddingLeft: "32px"
              }}>
                "To nurture informed, innovative and responsible global citizens who approach 
                the world with curiosity and integrity."
              </p>
            </div>
          </Reveal>

          {/* Mission Side */}
          <Reveal direction="right">
            <div style={{ 
              background: themes.primary, 
              padding: isPhone ? "40px 32px" : "60px 48px", 
              borderRadius: "40px", 
              color: "#fff",
              boxShadow: "0 24px 48px rgba(0,0,0,0.15)"
            }}>
              <h2 className="editorial-title" style={{ fontSize: "2.5rem", marginBottom: "40px", color: themes.softAccent }}>Our Mission</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {[
                  "Deliver accurate, researched-based content",
                  "Support students in their academic journey",
                  "Promote critical thinking & digital literacy",
                  "Drive sustainable development awareness",
                  "Foster creativity and leadership skills"
                ].map((text, i) => (
                  <div key={i} style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                    <div style={{ 
                      marginTop: "6px",
                      width: "10px", 
                      height: "10px", 
                      borderRadius: "50%", 
                      background: themes.accent,
                      flexShrink: 0 
                    }} />
                    <p style={{ fontSize: "1.05rem", opacity: 0.9, lineHeight: 1.5 }}>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <br />
<Reveal direction="up" delay={120}>
  <div
    className="glass-card"
    style={{
      padding: isPhone ? "32px 24px" : "48px 42px",
      borderRadius: "36px",
      display: "grid",
      gridTemplateColumns: isLaptop ? "1fr 1fr" : "1fr",
      gap: "48px",
      alignItems: "flex-start",
    }}
  >
    {/* Editorial Policy */}
    <div>
      <h3
        className="editorial-title"
        style={{
          fontSize: "2rem",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        ✍️ Editorial Policy
      </h3>

      <p style={{ color: themes.textMuted, marginBottom: "16px", lineHeight: 1.6 }}>
        At e-Volve, we follow strict editorial standards to ensure quality,
        credibility, and social responsibility:
      </p>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gap: "12px",
        }}
      >
        {[
          "Original Content",
          "Plagiarism-Free Articles",
          "Fact-Checked Information",
          "Ethical Journalism",
          "Respect for Diversity",
        ].map((item, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={18} color={themes.accent} />
            {item}
          </li>
        ))}
      </ul>

      <p
        style={{
          marginTop: "20px",
          fontSize: "0.95rem",
          color: themes.textMuted,
          lineHeight: 1.6,
        }}
      >
        We ensure every article maintains quality, authenticity, and social
        responsibility.
      </p>
    </div>

    {/* Our Team */}
    <div>
      <h3
        className="editorial-title"
        style={{
          fontSize: "2rem",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        👥 Our Team
      </h3>

      <p style={{ color: themes.textMuted, marginBottom: "16px", lineHeight: 1.6 }}>
        Our diverse team collaborates to deliver high-quality digital publications:
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "14px",
        }}
      >
        {[
          "Editors",
          "Subject Experts",
          "Content Writers",
          "Designers",
          "Technical Support Staff",
        ].map((role, i) => (
          <div
            key={i}
            style={{
              padding: "12px 16px",
              borderRadius: "14px",
              background: "rgba(99, 102, 241, 0.08)",
              fontWeight: 600,
              fontSize: "0.95rem",
            }}
          >
            {role}
          </div>
        ))}
      </div>
    </div>
  </div>
</Reveal>
        {/* ── WHY CHOOSE US: MODULAR CARDS ───────────────────────── */}
        <Divider label="Why e-Volve" />

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: isPhone ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)", 
          gap: "24px" 
        }}>
          {[
            { title: "Quality & Verified Content", icon: BarChart3, color: "#6366f1" },
            { title: "Student & Youth Friendly", icon: Users, color: "#10b981" },
            { title: "Expert Contributions", icon: PenLine, color: "#f59e0b" },
            { title: "Easy-to-Read Format", icon: BookOpen, color: "#ec4899" },
            { title: "Mobile & Web Compatible", icon: Sparkles, color: "#8b5cf6" },
            { title: "Free Learning Resources", icon: Zap, color: "#f43f5e" }
          ].map((item, idx) => (
            <Reveal key={idx} delay={idx * 50} direction="up" distance={20}>
              <div className="glass-card" style={{ 
                padding: "28px", 
                borderRadius: "24px", 
                display: "flex", 
                alignItems: "center", 
                gap: "20px" 
              }}>
                <div style={{ 
                  width: "48px", 
                  height: "48px", 
                  borderRadius: "12px", 
                  background: `${item.color}10`, 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  color: item.color
                }}>
                  <item.icon size={22} />
                </div>
                <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{item.title}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── CALL TO ACTION ──────────────────────────────────────── */}
        <Reveal delay={400} direction="zoom">
          <div style={{ 
            marginTop: "120px", 
            padding: "80px 40px", 
            borderRadius: "48px", 
            background: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)", 
            textAlign: "center",
            color: "#fff",
            position: "relative",
            overflow: "hidden"
          }}>
            {/* Ambient Blobs */}
            <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "200px", height: "200px", background: "rgba(255,255,255,0.1)", borderRadius: "50%", filter: "blur(40px)" }} />
            <div style={{ position: "absolute", bottom: "-50px", right: "-50px", width: "250px", height: "250px", background: "rgba(0,0,0,0.1)", borderRadius: "50%", filter: "blur(40px)" }} />
            
            <h2 className="editorial-title" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", marginBottom: "24px" }}>
              Ready to Evolve?
            </h2>
            <p style={{ maxWidth: "600px", margin: "0 auto 40px", fontSize: "1.2rem", opacity: 0.9 }}>
              Join our community and stay updated with the latest in science, technology, and more.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
               <Link to="/contact" style={{ textDecoration: "none" }}>
              <button style={{ 
                padding: "16px 40px", 
                borderRadius: "16px", 
                background: "#fff", 
                color: themes.accent, 
                border: "none", 
                fontWeight: 700, 
                fontSize: "1.1rem", 
                cursor: "pointer",
                boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                transition: "transform 0.2s"
              }}
              onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
              >
                Join Now
              </button>
              </Link>
               <Link to="/contact" style={{ textDecoration: "none" }}>
              <button style={{ 
                padding: "16px 40px", 
                borderRadius: "16px", 
                background: "rgba(255,255,255,0.1)", 
                color: "#fff", 
                border: "1px solid rgba(255,255,255,0.2)", 
                fontWeight: 700, 
                fontSize: "1.1rem", 
                cursor: "pointer",
                backdropFilter: "blur(10px)"
              }}>
                Contact Us
              </button>
              </Link>
            </div>
          </div>
        </Reveal>

      </div>
    </main>
  );
};

export default AboutUs;
