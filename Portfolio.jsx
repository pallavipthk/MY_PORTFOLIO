import React, { useState, useRef, useEffect, useCallback, createContext, useContext } from 'react';
import { 
  Mail, Linkedin, Github, ExternalLink, MapPin, GraduationCap, 
  Trophy, Award, Check, ChevronRight, Sun, Moon, Send, 
  Briefcase, Code, User, FileText, Menu, X, ArrowRight, Brain, Layout, Server, Database, Cloud, ShieldAlert, Code2
} from 'lucide-react';

// Icons lookup mapper for dynamic skill components
const iconMap = {
  Brain,
  Layout,
  Server,
  Database,
  Cloud,
  ShieldAlert,
  Code2
};

// ==========================================
// 1. Mock Data Setup
// ==========================================

const projectsData = [
  {
    id: 11,
    title: "Safeguard AI",
    description: "An AI-powered content guardrail and safety filter platform designed to analyze LLM prompts, detect toxicity, hallucinations, and prevent security vulnerabilities in real-time.",
    tech: ["Python", "FastAPI", "Transformers", "React", "PyTorch"],
    glow: "#f472b6", // Pastel pink glow
    emoji: "🛡️",
  },
  {
    id: 1,
    title: "EcoGuardian",
    description: "Full-stack environmental monitoring platform featuring live carbon footprint analytics, simulated AQI alerts, tree plantation tracking, and an AI eco-chatbot.",
    tech: ["Python", "Flask", "SQLite", "IoT Sensors", "Generative AI"],
    glow: "#10b981", // Emerald Green
    emoji: "🌿",
  },
  {
    id: 2,
    title: "MediTwin AI",
    description: "High-accuracy clinical diagnostics assistant utilizing medical LLMs and custom ML classification models for patient symptom analysis.",
    tech: ["Python", "TensorFlow", "FastAPI", "React", "Medical LLMs"],
    glow: "#6366f1", // Sleek Indigo
    emoji: "🏥",
  },
  {
    id: 3,
    title: "Resume Maker",
    description: "Developer-focused resume builder featuring dynamic markdown templates, real-time local previews, and automated PDF export.",
    tech: ["React", "JavaScript", "HTML5", "CSS3", "jspdf"],
    glow: "#06b6d4", // Electric Cyan
    emoji: "📄",
  },
  {
    id: 4,
    title: "AQI Monitoring & Prediction System",
    description: "Environmental data analytics dashboard leveraging machine learning algorithms to forecast pollution levels and PM2.5 metrics.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Flask", "Leaflet.js"],
    glow: "#8b5cf6", // Premium Purple
    emoji: "🌬️",
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "An interactive, performance-optimized single-page portfolio showcasing personal artifacts with 3D tilts and smooth glassmorphism.",
    tech: ["React", "HTML5", "CSS3", "Babel", "Lucide Icons"],
    glow: "#f59e0b", // Sleek Amber
    emoji: "💻",
  },
  {
    id: 6,
    title: "Memory Game",
    description: "Interactive card-matching logical puzzle designed with deterministic state machines and smooth canvas transition states.",
    tech: ["React", "CSS3", "LocalStorage", "Confetti"],
    glow: "#f43f5e", // Professional Crimson
    emoji: "🎮",
  },
  {
    id: 7,
    title: "Typing Speed Test",
    description: "Performance benchmarking application charting user keystroke velocity (WPM), diagnostic accuracy, and historical analytics.",
    tech: ["React", "Chart.js", "LocalStorage", "CSS Flexbox"],
    glow: "#3b82f6", // Royal Blue
    emoji: "⌨️",
  },
  {
    id: 8,
    title: "Scientific Calculator",
    description: "Floating-point calculator supporting scientific functions, nested brackets, and custom mathematical evaluation scripts.",
    tech: ["React", "Math.js", "CSS Grid", "Unit Testing"],
    glow: "#14b8a6", // High-tech Teal
    emoji: "🔢",
  },
  {
    id: 9,
    title: "DeskGuard",
    description: "Local productivity tracker executing passive window analysis and SQLite session logging to evaluate developer workflow focus.",
    tech: ["Electron.js", "React", "Node.js", "SQLite"],
    glow: "#ef4444", // Deep Red
    emoji: "🛡️",
  },
  {
    id: 10,
    title: "Weather AI",
    description: "Deep learning forecasting interface leveraging PyTorch predictive architectures, FastAPI endpoints, and OpenWeather feeds.",
    tech: ["Python", "PyTorch", "OpenWeather", "FastAPI", "React"],
    glow: "#84cc16", // Lime Green
    emoji: "🌦️",
  }
];

const skillsData = [
  {
    category: "Programming Languages",
    count: "5 Core",
    icon: "Code2",
    glow: "#6366f1", // Indigo
    items: ["Python", "Java", "C", "JavaScript", "SQL"]
  },
  {
    category: "Web Technologies",
    count: "5 Techs",
    icon: "Layout",
    glow: "#0ea5e9", // Sky Blue
    items: ["HTML", "CSS", "Responsive Web Design", "Frontend Development", "API Integration"]
  },
  {
    category: "AI & Data Science",
    count: "7 Areas",
    icon: "Brain",
    glow: "#14b8a6", // Teal
    items: ["Machine Learning", "Generative AI", "Natural Language Processing (NLP)", "Data Analysis", "Data Visualization", "Pandas", "NumPy"]
  },
  {
    category: "Software Engineering",
    count: "6 Areas",
    icon: "ShieldAlert",
    glow: "#8b5cf6", // Violet
    items: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Database Management", "Software Testing", "Debugging", "Version Control (Git)"]
  },
  {
    category: "Product & Business",
    count: "7 Areas",
    icon: "Server",
    glow: "#f59e0b", // Amber
    items: ["Product Management", "Agile Methodologies", "Scrum", "User Research", "Requirement Gathering", "Stakeholder Management", "Analytical Thinking"]
  },
  {
    category: "Tools & Platforms",
    count: "6 Platforms",
    icon: "Database",
    glow: "#ec4899", // Rose Pink
    items: ["Git", "GitHub", "VS Code", "Google Colab", "Microsoft Excel", "Power BI"]
  },
  {
    category: "Cloud & IoT",
    count: "4 Areas",
    icon: "Cloud",
    glow: "#10b981", // Emerald
    items: ["Cloud Computing", "ESP32", "Arduino", "Sensor Integration"]
  }
];

const certificationsData = [
  { title: "Introduction to Generative AI", org: "Google", glow: "#6366f1" },
  { title: "Machine Learning Algorithms", org: "Google", glow: "#14b8a6" },
  { title: "Cyber Security Fundamentals", org: "Cyber Security Associate", glow: "#ef4444" },
  { title: "Cyber Attacks and Threats", org: "Cyber Security Associate", glow: "#ef4444" },
  { title: "Virtual Cloud Computing", org: "Hands-on Training & Cert", glow: "#06b6d4" },
  { title: "Applied Python for Data Science", org: "Professional Cert", glow: "#3b82f6" },
  { title: "Certified Product Manager", org: "Strategy, Planning & Execution", glow: "#f59e0b" },
  { title: "Digital Marketing Professional", org: "SEO, Analytics & Strategy", glow: "#0d9488" },
  { title: "Cybersecurity Analyst", org: "Tata Group (Forage)", glow: "#1e3a8a" },
  { title: "Data Science Specialization", org: "BCG X (Forage)", glow: "#0f766e" },
  { title: "Data Analytics & Visualization", org: "Accenture (Forage)", glow: "#8b5cf6" },
  { title: "Data Analytics Program", org: "Deloitte (Forage)", glow: "#84cc16" },
  { title: "Operations & Markets Program", org: "Goldman Sachs (Forage)", glow: "#475569" }
];

const awardsData = [
  { title: "Winner – QuizoMania: Battle of Bytes", event: "Government Mahila Engineering College, Ajmer", org: "College Dept", emoji: "🏆", glow: "#6366f1", type: "WINNER" },
  { title: "Winner – Connect the Dots", event: "IIM Rohtak", org: "IIM Council", emoji: "⭐", glow: "#f59e0b", type: "WINNER" },
  { title: "Winner – Build It On", event: "TCET Hackathon", org: "TCET Developer Club", emoji: "💡", glow: "#10b981", type: "WINNER" },
  { title: "Winner – CreAition", event: "MPSTME Hackathon", org: "NMIMS University", emoji: "🏅", glow: "#8b5cf6", type: "WINNER" },
  { title: "Winner – Poster Making Competition", event: "Udaan Festival", org: "Festival Committee", emoji: "🎨", glow: "#ec4899", type: "WINNER" },
  { title: "Winner – Essay Writing Competition", event: "Fr. C. Rodrigues Institute of Technology", org: "FCRIT Committee", emoji: "✍️", glow: "#06b6d4", type: "WINNER" },
  { title: "National Finalist – SAMVAD Magazine", event: "Article Publication Competition", org: "SAMVAD Editorial Board", emoji: "🚀", glow: "#ef4444", type: "NATIONAL FINALIST" }
];

const experienceData = [
  {
    role: "Web Developer Intern",
    company: "Vaid PR",
    period: "Dec 2025 – Apr 2026",
    glow: "#c084fc",
    bullets: [
      "Developed interactive and responsive web pages utilizing HTML, CSS, and modern JavaScript.",
      "Optimized site performance, improving loading speed and accessibility parameters.",
      "Collaborated closely on enhancing functionality and core search engine indexing layouts."
    ]
  },
  {
    role: "Software Testing Intern",
    company: "PRAM EDU",
    period: "Dec 2025 – Feb 2026",
    glow: "#a3e635",
    bullets: [
      "Conducted extensive functional, integration, and regression testing across key platform portals.",
      "Identified and cataloged application bugs, cooperating with developers to confirm patches.",
      "Drafted comprehensive test case logs for automation testing workflows."
    ]
  }
];

const expertiseData = [
  "Software Development", "Full-Stack Development", "Web Application Development", 
  "Artificial Intelligence", "Machine Learning", "Data Analytics", 
  "Data Visualization", "Product Management", "Business Analysis", 
  "Generative AI", "Cloud Computing", "Cybersecurity", "Software Testing", 
  "Database Management", "Agile Methodologies", "Problem Solving", 
  "Leadership", "Team Collaboration"
];

const softSkillsData = [
  "Leadership", "Communication", "Team Collaboration", 
  "Analytical Thinking", "Time Management", "Decision Making", "Adaptability"
];

const techStrengthsData = [
  "Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", 
  "Database Management", "Software Design", "Problem Solving", 
  "Software Testing", "Debugging", "API Design & Integration"
];

// ==========================================
// 2. Custom Tilt Hook & Component
// ==========================================

const useTilt = (cardRef, innerRef, flareRef, glowRef, intensity = 8) => {
  const rx = useRef(0);
  const ry = useRef(0);
  const targetRx = useRef(0);
  const targetRy = useRef(0);
  
  const gx = useRef(50);
  const gy = useRef(50);
  const targetGx = useRef(50);
  const targetGy = useRef(50);
  
  const isHovered = useRef(false);
  const rafId = useRef(null);
  
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    
    const isTouch = window.matchMedia("(pointer:coarse)").matches;
    if (isTouch) return;
    
    const updatePhysics = () => {
      const lerpFactor = isHovered.current ? 0.12 : 0.10;
      
      rx.current += (targetRx.current - rx.current) * lerpFactor;
      ry.current += (targetRy.current - ry.current) * lerpFactor;
      
      gx.current += (targetGx.current - gx.current) * lerpFactor;
      gy.current += (targetGy.current - gy.current) * lerpFactor;
      
      if (innerRef.current) {
        innerRef.current.style.transform = `rotateX(${rx.current.toFixed(2)}deg) rotateY(${ry.current.toFixed(2)}deg)`;
      }
      
      if (flareRef.current) {
        flareRef.current.style.background = `radial-gradient(circle at ${gx.current.toFixed(1)}% ${gy.current.toFixed(1)}%, rgba(255,255,255,0.18), transparent 55%)`;
      }
      
      if (glowRef.current) {
        const glowColor = glowRef.current.dataset.glowColor || 'rgba(255, 179, 198, 0.4)';
        glowRef.current.style.background = `radial-gradient(circle at ${gx.current.toFixed(1)}% ${gy.current.toFixed(1)}%, ${glowColor}, transparent 55%)`;
      }
      
      if (!isHovered.current && Math.abs(rx.current) < 0.05 && Math.abs(ry.current) < 0.05) {
        rx.current = 0;
        ry.current = 0;
        if (innerRef.current) {
          innerRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
        }
        rafId.current = null;
        return;
      }
      
      rafId.current = requestAnimationFrame(updatePhysics);
    };
    
    const startRaf = () => {
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updatePhysics);
      }
    };
    
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const px = (x / rect.width) * 2 - 1;
      const py = (y / rect.height) * 2 - 1;
      
      targetRx.current = -py * intensity;
      targetRy.current = px * intensity;
      
      targetGx.current = (x / rect.width) * 100;
      targetGy.current = (y / rect.height) * 100;
      
      startRaf();
    };
    
    const handleMouseEnter = () => {
      isHovered.current = true;
      if (flareRef.current) flareRef.current.style.opacity = '1';
      if (glowRef.current) glowRef.current.style.opacity = '0.72';
      startRaf();
    };
    
    const handleMouseLeave = () => {
      isHovered.current = false;
      targetRx.current = 0;
      targetRy.current = 0;
      
      if (flareRef.current) flareRef.current.style.opacity = '0';
      if (glowRef.current) glowRef.current.style.opacity = '0';
      startRaf();
    };
    
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [intensity, cardRef, innerRef, flareRef, glowRef]);
};

const TiltCard = ({ children, glowColor = '#ffb3c6', style = {}, intensity = 8, theme, ...props }) => {
  const cardRef = useRef(null);
  const innerRef = useRef(null);
  const flareRef = useRef(null);
  const glowRef = useRef(null);
  
  useTilt(cardRef, innerRef, flareRef, glowRef, intensity);
  
  // Cute Claymorphic Styling: High border radius + outer shadow + inset 3D lighting shadows
  const innerCardStyle = {
    background: theme.card,
    border: `2px solid ${theme.border}`,
    borderRadius: '28px', // Extra rounded & cute
    padding: '24px',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
    transformStyle: 'preserve-3d',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Bouncy claymorphic response
    // Premium 3D Claymorphism: soft outer glow + inset white glossy highlights + inset dark base shadow
    boxShadow: `0 20px 40px -12px ${glowColor}3d, inset 3px 3px 6px rgba(255,255,255,0.2), inset -3px -3px 6px rgba(0,0,0,0.15)`,
    ...style
  };
  
  return (
    <div 
      ref={cardRef}
      style={{
        position: 'relative',
        perspective: '1100px',
        width: '100%',
        height: '100%',
      }}
      {...props}
    >
      <div 
        ref={glowRef}
        data-glow-color={glowColor}
        style={{
          position: 'absolute',
          inset: '-20px',
          zIndex: -1,
          filter: 'blur(26px)',
          opacity: 0,
          transition: 'opacity 0.35s ease-in-out',
          pointerEvents: 'none',
          borderRadius: '36px',
        }}
      />
      
      <div 
        ref={innerRef}
        style={{
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
          transition: 'transform 0.1s linear',
        }}
      >
        <div style={innerCardStyle}>
          {children}
        </div>
        
        <div 
          ref={flareRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            pointerEvents: 'none',
            borderRadius: '26px',
            opacity: 0,
            transition: 'opacity 0.35s ease-in-out',
          }}
        />
      </div>
    </div>
  );
};

// ==========================================
// 3. Helper Theme & Shared Components
// ==========================================

const getTheme = (isDark) => {
  if (isDark) {
    return {
      bg: '#0c0a1a', // Soft midnight indigo-violet (brings out cute vibes)
      bgAlt: '#141226', // Slightly lighter indigo-violet
      card: 'rgba(20, 18, 42, 0.72)', // Bubbly translucent dark card
      border: 'rgba(244, 114, 182, 0.18)', // Pastel pink tinted border
      borderH: 'rgba(192, 132, 252, 0.4)', // Soft violet hover
      text: '#f8fafc',
      muted: '#cbd5e1', // Slate-300 for premium legibility
      dim: '#94a3b8',
      accent: '#f472b6', // Cute pastel rose pink accent
      accentB: 'rgba(244, 114, 182, 0.12)',
      navBg: 'rgba(12, 10, 26, 0.8)',
      grad: 'linear-gradient(135deg, #ff758f 0%, #ff8fa3 30%, #c084fc 70%, #6366f1 100%)', // Gorgeous pastel pink-indigo-lavender gradient
      heroGrad: 'radial-gradient(circle at center, rgba(244, 114, 182, 0.15) 0%, rgba(192, 132, 252, 0.05) 50%, transparent 100%)'
    };
  } else {
    return {
      bg: '#faf8fd', // Extremely cute, soft lavender-white background
      bgAlt: '#f3eefc', // Cozy pastel lavender alt background
      card: 'rgba(255, 255, 255, 0.88)', // Clean milk-white glassmorphic card
      border: 'rgba(244, 114, 182, 0.22)', // Soft pastel pink border
      borderH: 'rgba(192, 132, 252, 0.45)', // Soft purple border
      text: '#2e1065', // Dark deep purple text (soft & friendly instead of harsh black)
      muted: '#5b21b6', // Medium purple-gray for cozy professional look
      dim: '#7c3aed', // Purple dim text
      accent: '#db2777', // Rich bubblegum pink for light mode visibility
      accentB: 'rgba(219, 39, 119, 0.08)',
      navBg: 'rgba(250, 248, 253, 0.85)',
      grad: 'linear-gradient(135deg, #db2777 0%, #ec4899 40%, #8b5cf6 100%)', // Energetic cute pink-purple gradient
      heroGrad: 'radial-gradient(circle at center, rgba(219, 39, 119, 0.08) 0%, rgba(139, 92, 246, 0.03) 50%, transparent 100%)'
    };
  }
};

const getTagStyle = (accentHex) => ({
  backgroundColor: `${accentHex}10`,
  border: `1px solid ${accentHex}30`,
  color: accentHex,
  padding: '6px 12px',
  borderRadius: '24px', // Sleek modern pill tags
  fontSize: '11px',
  fontWeight: '600',
  fontFamily: 'Plus Jakarta Sans, sans-serif', // Clean geometric font
  whiteSpace: 'nowrap',
  transform: 'translateZ(10px)',
});

const SectionHeader = ({ label, title, theme }) => {
  return (
    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
      <div style={{ 
        fontFamily: 'Plus Jakarta Sans, sans-serif', 
        fontSize: '13px', 
        color: theme.accent, 
        letterSpacing: '2px',
        textTransform: 'uppercase',
        marginBottom: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontWeight: '700'
      }}>
        <span>//</span> {label} <span>//</span>
      </div>
      <h2 style={{
        fontSize: 'clamp(28px, 5vw, 42px)',
        fontWeight: '800',
        margin: 0,
        backgroundImage: theme.grad,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
        display: 'inline-block',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        letterSpacing: '-1.2px',
        transition: 'none'
      }}>
        {title}
      </h2>
    </div>
  );
};

const InteractiveButton = ({ children, style = {}, onClick, theme, variant = 'gradient' }) => {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  
  const baseStyle = {
    padding: '14px 28px',
    borderRadius: '28px', // Bubbly round corners
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    fontSize: '13px',
    fontWeight: '800',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Extra bouncy!
    border: 'none',
    outline: 'none',
    transform: active ? 'scale(0.92) translateY(0px)' : hover ? 'scale(1.05) translateY(-3px)' : 'scale(1) translateY(0)',
    boxShadow: hover ? `0 14px 28px -8px ${theme.accent}66, inset 2px 2px 4px rgba(255,255,255,0.3)` : `0 4px 10px rgba(0,0,0,0.05)`,
    ...style
  };
  
  const variantStyles = {
    gradient: {
      background: theme.grad,
      color: '#ffffff',
    },
    ghost: {
      background: 'transparent',
      border: `2px solid ${theme.border}`,
      color: theme.text,
    }
  };
  
  const mergedStyle = {
    ...baseStyle,
    ...variantStyles[variant],
    ...(variant === 'ghost' && hover ? { borderColor: theme.accent, background: `${theme.accent}0d` } : {})
  };
  
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      onClick={onClick}
      style={mergedStyle}
    >
      {children}
    </button>
  );
};

// 3.5 Creative Layout Component
const FloatingPC = ({ theme }) => {
  return (
    <div className="pc-float-container" style={{
      width: '100%',
      maxWidth: '430px',
      height: '310px',
      position: 'relative',
      perspective: '1200px',
      transformStyle: 'preserve-3d'
    }}>
      {/* 3D Monitor Body (Sleek Graphite/Titanium Metallic chassis) */}
      <div style={{
        width: '100%',
        height: '240px',
        borderRadius: '24px', // Professional bezels
        background: 'linear-gradient(135deg, #374151 0%, #1f2937 100%)', // Sleek metallic gray
        border: '3.5px solid rgba(255, 255, 255, 0.08)',
        boxShadow: `0 25px 50px -15px rgba(0,0,0,0.6), inset 2px 2px 4px rgba(255,255,255,0.1), inset -2px -2px 4px rgba(0,0,0,0.4)`,
        padding: '10px',
        position: 'relative',
        zIndex: 2,
        boxSizing: 'border-box',
        transform: 'rotateY(-6deg) rotateX(4deg)',
        transformStyle: 'preserve-3d',
      }}>
        {/* Bezel reflection */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(125deg, rgba(255,255,255,0.15) 0%, transparent 40%)',
          borderRadius: 'inherit',
          pointerEvents: 'none',
          zIndex: 5
        }} />

        {/* Screen Glass Inner (Sleek dark console IDE) */}
        <div style={{
          width: '100%',
          height: '100%',
          background: '#090d16',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px',
          boxSizing: 'border-box',
          transform: 'translateZ(12px)',
          boxShadow: 'inset 0 0 12px rgba(0,0,0,0.8)'
        }}>
          {/* IDE Window Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            backgroundColor: '#05070c',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
          }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            </div>
            
            <span style={{ color: theme.dim, fontSize: '10px', fontWeight: 'bold', fontFamily: 'JetBrains Mono' }}>developer_profile.json</span>
            
            <span style={{ color: '#6366f1', fontSize: '9px', fontWeight: 'bold' }}>JSON</span>
          </div>

          {/* IDE Screen Lines Layout */}
          <div style={{
            flex: 1,
            padding: '12px',
            lineHeight: 1.45,
            color: '#a5f3fc',
            textAlign: 'left'
          }}>
            <span style={{ color: '#6366f1' }}>1</span> &nbsp; <span style={{ color: '#fff' }}>&#123;</span><br />
            <span style={{ color: '#6366f1' }}>2</span> &nbsp;&nbsp;&nbsp; <span style={{ color: '#818cf8' }}>"engineer"</span>: <span style={{ color: '#14b8a6' }}>"Pallavi Pathak"</span>,<br />
            <span style={{ color: '#6366f1' }}>3</span> &nbsp;&nbsp;&nbsp; <span style={{ color: '#818cf8' }}>"specialty"</span>: <span style={{ color: '#14b8a6' }}>"CS / AI & ML"</span>,<br />
            <span style={{ color: '#6366f1' }}>4</span> &nbsp;&nbsp;&nbsp; <span style={{ color: '#818cf8' }}>"stack"</span>: <span style={{ color: '#e5e7eb' }}>[</span><span style={{ color: '#38bdf8' }}>"Python"</span>, <span style={{ color: '#38bdf8' }}>"React"</span>, <span style={{ color: '#38bdf8' }}>"SQL"</span><span style={{ color: '#e5e7eb' }}>]</span>,<br />
            <span style={{ color: '#6366f1' }}>5</span> &nbsp;&nbsp;&nbsp; <span style={{ color: '#818cf8' }}>"flagship"</span>: <span style={{ color: '#2dd4bf' }}>"EcoGuardian"</span><br />
            <span style={{ color: '#6366f1' }}>6</span> &nbsp; <span style={{ color: '#fff' }}>&#125;</span><br />
            
            {/* Terminal blinking prompt */}
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: theme.accent }}>$</span>
              <span style={{ color: '#818cf8' }}>python app.py --run</span>
              <span style={{
                width: '6px',
                height: '11px',
                backgroundColor: theme.accent,
                display: 'inline-block',
                animation: 'pulse-ring 1s infinite'
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Monitor Stand Base (Graphite metallic base) */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '-2px',
        transform: 'rotateY(-6deg) rotateX(4deg) translateZ(-5px)'
      }}>
        {/* Support Pillar */}
        <div style={{
          width: '24px',
          height: '45px',
          background: 'linear-gradient(to right, #4b5563, #1f2937)',
          borderLeft: '1px solid rgba(255,255,255,0.1)',
          borderRight: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
        }} />
        
        {/* Base Plate */}
        <div style={{
          width: '120px',
          height: '10px',
          background: 'linear-gradient(to bottom, #4b5563 0%, #111827 100%)',
          borderRadius: '6px 6px 4px 4px',
          borderBottom: '2.5px solid rgba(0, 0, 0, 0.3)',
          boxShadow: '0 6px 12px rgba(0,0,0,0.5)'
        }} />
      </div>
    </div>
  );
};

// ==========================================
// 4. Individual Page Components
// ==========================================

// --- HOME PAGE ---
const HomePage = ({ navigateTo, theme, isDark }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'row', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      minHeight: 'calc(100vh - 180px)', 
      position: 'relative',
      gap: '40px',
      flexWrap: 'wrap-reverse',
      width: '100%'
    }}>
      
      {/* Background Orbs & Professional 3D floating elements */}
      <div style={{
        position: 'absolute',
        top: '2%',
        left: '10%',
        width: 'clamp(250px, 40vw, 450px)',
        height: 'clamp(250px, 40vw, 450px)',
        background: theme.heroGrad,
        zIndex: -1,
        pointerEvents: 'none',
      }} />

      {/* Modern Floating Parallax Shapes */}
      {/* 1. Lightning bolt */}
      <div className="shape-float" style={{
        position: 'absolute',
        top: '15%',
        right: '42%',
        fontSize: '24px',
        filter: 'drop-shadow(0 4px 8px rgba(99,102,241,0.25))',
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.7
      }}>
        ⚡
      </div>

      {/* 2. Brain Icon representation */}
      <div className="shape-float-reverse" style={{
        position: 'absolute',
        bottom: '22%',
        left: '12%',
        fontSize: '28px',
        filter: 'drop-shadow(0 4px 10px rgba(20,184,166,0.2))',
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.6
      }}>
        🧠
      </div>

      {/* 3. Tech Node */}
      <div className="shape-rotate-3d" style={{
        position: 'absolute',
        top: '40%',
        left: '46%',
        fontSize: '22px',
        filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))',
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.5
      }}>
        💻
      </div>

      {/* Left Text Grid */}
      <div style={{
        flex: '1 1 500px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        position: 'relative',
        zIndex: 3
      }}>
        {/* Status Badge & Avatar Block */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '24px'
        }}>
          <img src="avatar.jpg" alt="Pallavi Pathak" style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: `2px solid ${theme.accent}`,
            objectFit: 'cover',
            boxShadow: `0 4px 12px ${theme.accent}33`
          }} />
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            border: `1.5px solid ${theme.accent}`,
            padding: '5px 14px',
            borderRadius: '50px',
            backgroundColor: `${theme.accent}0d`,
          }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: theme.accent,
              marginRight: '8px',
              display: 'inline-block',
              animation: isDark ? 'pulse-ring 2s infinite' : 'pulse-ring-light 2s infinite',
            }} />
            <span style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '10.5px',
              fontWeight: '700',
              letterSpacing: '0.8px',
              color: theme.accent
            }}>
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </div>

        {/* Giant Name */}
        <h1 style={{
          fontSize: 'clamp(36px, 6.5vw, 68px)',
          fontWeight: '800',
          textAlign: 'left',
          margin: '0 0 14px 0',
          backgroundImage: theme.grad,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          lineHeight: 1.15,
          letterSpacing: '-1.8px',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          paddingBottom: '4px',
          transition: 'none'
        }}>
          Pallavi Rakesh Pathak
        </h1>

        {/* Monospace Subtitle */}
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 'clamp(13px, 2vw, 16px)',
          color: theme.muted,
          textAlign: 'left',
          margin: '0 0 24px 0',
          letterSpacing: '-0.5px',
          fontWeight: '600'
        }}>
          &lt; Computer Science Engineering (AI & ML) · Software Developer /&gt;
        </p>

        {/* Short Summary Description */}
        <p style={{
          fontSize: '15px',
          color: theme.muted,
          lineHeight: 1.65,
          margin: '0 0 36px 0',
          maxWidth: '580px',
          fontFamily: 'Outfit, sans-serif'
        }}>
          I design and build intelligent, data-driven, and highly scalable software products. Currently engineering solutions in artificial intelligence, databases, and full-stack systems at the University of Mumbai.
        </p>

        {/* Stat Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
          width: '100%',
          maxWidth: '560px',
          gap: '14px',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          {[
            { number: "10+", label: "Projects" },
            { number: "12+", label: "Certifications" },
            { number: "7+", label: "Event Wins" },
            { number: "2+", label: "Internships" }
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '14px 6px',
              borderRadius: '20px',
              border: `2.5px solid ${theme.border}`,
              background: theme.card,
              backdropFilter: 'blur(8px)',
              boxShadow: `0 8px 20px -8px ${theme.accent}1f`
            }}>
              <div style={{ fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: '850', color: theme.accent, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: '2px' }}>
                {stat.number}
              </div>
              <div style={{ fontSize: '10px', fontWeight: '700', color: theme.muted, textTransform: 'uppercase', letterSpacing: '0.8px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Action CTA Buttons */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <InteractiveButton theme={theme} onClick={() => navigateTo('About')}>
            Explore Profile <ArrowRight size={16} />
          </InteractiveButton>
          <InteractiveButton theme={theme} variant="ghost" onClick={() => navigateTo('Contact')}>
            Get In Touch
          </InteractiveButton>
        </div>
      </div>

      {/* Right Interactive 3D PC Monitor */}
      <div style={{
        flex: '1 1 300px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        zIndex: 3
      }}>
        <TiltCard glowColor={theme.accent} intensity={6} theme={theme} style={{ background: 'transparent', border: 'none', padding: 0, boxShadow: 'none' }}>
          <FloatingPC theme={theme} />
        </TiltCard>
      </div>

    </div>
  );
};

// --- ABOUT PAGE ---
const AboutPage = ({ theme }) => {
  return (
    <div>
      <SectionHeader label="About Me" title="My Background & Purpose" theme={theme} />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '20px',
        alignItems: 'stretch'
      }}>
        {/* Col 1: Profile Bio Card */}
        <TiltCard glowColor="#3b82f6" theme={theme}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px', transform: 'translateZ(30px)' }}>
            <img src="avatar.jpg" alt="Pallavi Pathak" style={{
              width: '46px',
              height: '46px',
              borderRadius: '14px',
              border: `2.5px solid ${theme.border}`,
              objectFit: 'cover',
              boxShadow: '0 8px 16px -4px rgba(99, 102, 241, 0.3)'
            }} />
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', margin: 0, color: theme.text, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Profile Summary</h3>
              <p style={{ fontSize: '12px', color: theme.muted, margin: 0 }}>University of Mumbai</p>
            </div>
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px', lineHeight: 1.6, color: theme.muted, fontFamily: 'Outfit, sans-serif' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: theme.text }}>
              <MapPin size={16} style={{ color: theme.accent }} />
              <span>Mumbai, India</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: theme.text }}>
              <GraduationCap size={16} style={{ color: theme.accent, marginTop: '3px' }} />
              <div>
                <div style={{ fontWeight: '600' }}>Thakur Shyamnarayan Engineering College</div>
                <div style={{ fontSize: '12px', color: theme.muted }}>B.E. CS Engineering (AI & ML) · 2024-2028</div>
              </div>
            </div>
            
            <p style={{ margin: '8px 0 0 0' }}>
              I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, with a strong foundation in databases, software architecture, and full-stack system implementation.
            </p>
            <p style={{ margin: '8px 0' }}>
              I possess a strong knowledge of <strong>Data Structures & Algorithms (DSA)</strong>. Active in the competitive tech community, I have successfully participated in <strong>250+ events on Unstop</strong> to refine my analytical thinking and algorithmic problem-solving.
            </p>
            <p style={{ margin: 0 }}>
              Skilled in Python, Java, JavaScript, and SQL, I am passionate about constructing scalable, data-driven, and highly innovative software products that solve real-world problems.
            </p>
          </div>
          
          <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: '14px', marginTop: '18px', transform: 'translateZ(20px)' }}>
            <span style={{ fontSize: '11px', fontFamily: 'Plus Jakarta Sans, sans-serif', color: theme.dim, textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: '700' }}>Languages</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={getTagStyle('#3b82f6')}>English (Fluent)</span>
              <span style={getTagStyle('#10b981')}>Hindi (Fluent)</span>
              <span style={getTagStyle('#8b5cf6')}>Marathi (Conversational)</span>
            </div>
          </div>
        </TiltCard>

        {/* Col 2: Core Expertise List */}
        <TiltCard glowColor="#10b981" theme={theme}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px', transform: 'translateZ(30px)' }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '16px',
              backgroundColor: '#10b9811a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#10b981',
              boxShadow: '0 8px 16px -4px rgba(16, 185, 129, 0.3)'
            }}>
              <Brain size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', margin: 0, color: theme.text, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Fields of Expertise</h3>
              <p style={{ fontSize: '12px', color: theme.muted, margin: 0 }}>Domain knowledge areas</p>
            </div>
          </div>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            flex: 1,
            alignContent: 'flex-start',
            transform: 'translateZ(15px)'
          }}>
            {expertiseData.map((field, idx) => (
              <span key={idx} style={{
                fontSize: '11px',
                padding: '6px 12px',
                borderRadius: '12px',
                backgroundColor: theme.bgAlt,
                border: `1px solid ${theme.border}`,
                color: theme.muted,
                fontFamily: 'Outfit, sans-serif',
                fontWeight: '600',
                boxShadow: '0 3px 6px rgba(0,0,0,0.05)'
              }}>
                {field}
              </span>
            ))}
          </div>
        </TiltCard>

        {/* Col 3: Soft Skills & Technical Strengths */}
        <TiltCard glowColor="#ec4899" theme={theme}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px', transform: 'translateZ(30px)' }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '16px',
              backgroundColor: '#ec48991a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ec4899',
              boxShadow: '0 8px 16px -4px rgba(236, 72, 153, 0.3)'
            }}>
              <Code size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', margin: 0, color: theme.text, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Strengths & Soft Skills</h3>
              <p style={{ fontSize: '12px', color: theme.muted, margin: 0 }}>Traits & Engineering Capabilities</p>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px', transform: 'translateZ(20px)' }}>
            <div>
              <span style={{ fontSize: '11px', fontFamily: 'Plus Jakarta Sans, sans-serif', color: theme.dim, textTransform: 'uppercase', display: 'block', marginBottom: '6px', fontWeight: '700' }}>Technical Strengths</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {techStrengthsData.slice(0, 5).map((strength, sIdx) => (
                  <span key={sIdx} style={getTagStyle('#ec4899')}>{strength}</span>
                ))}
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: '12px' }}>
              <span style={{ fontSize: '11px', fontFamily: 'Plus Jakarta Sans, sans-serif', color: theme.dim, textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: '700' }}>Core Soft Skills</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {softSkillsData.map((soft, sIdx) => (
                  <span key={sIdx} style={{
                    fontSize: '11px',
                    padding: '6px 12px',
                    borderRadius: '24px',
                    backgroundColor: `${theme.accent}10`,
                    color: theme.accent,
                    border: `1px solid ${theme.accent}30`,
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: '700'
                  }}>{soft}</span>
                ))}
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
};

// --- SKILLS PAGE ---
const SkillsPage = ({ theme }) => {
  return (
    <div>
      <SectionHeader label="My Stack" title="Core Technical Capabilities" theme={theme} />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {skillsData.map((skill, idx) => {
          const DynamicIcon = iconMap[skill.icon] || Code;
          
          return (
            <TiltCard key={idx} glowColor={skill.glow} theme={theme}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px', transform: 'translateZ(30px)' }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '16px',
                  backgroundColor: `${skill.glow}1a`,
                  color: skill.glow,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 8px 16px -4px ${skill.glow}4d`
                }}>
                  <DynamicIcon size={22} />
                </div>
                
                <span style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '11px',
                  color: theme.dim,
                  fontWeight: '700'
                }}>
                  {skill.count}
                </span>
              </div>
              
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, margin: '0 0 16px 0', fontFamily: 'Plus Jakarta Sans, sans-serif', transform: 'translateZ(20px)' }}>
                {skill.category}
              </h3>
              
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', transform: 'translateZ(25px)' }}>
                {skill.items.map((item, itemIdx) => (
                  <span key={itemIdx} style={getTagStyle(skill.glow)}>
                    {item}
                  </span>
                ))}
              </div>
            </TiltCard>
          );
        })}
      </div>
    </div>
  );
};

// --- PROJECTS PAGE ---
const ProjectsPage = ({ theme }) => {
  return (
    <div>
      <SectionHeader label="Portfolios" title="Selected Software Artifacts" theme={theme} />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(295px, 1fr))',
        gap: '22px'
      }}>
        {projectsData.map((project, idx) => {
          return (
            <TiltCard key={idx} glowColor={project.glow} theme={theme} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              {/* Header Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', transform: 'translateZ(30px)' }}>
                <span style={{ fontSize: '24px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' }}>{project.emoji}</span>
                
                {/* Traffic-light dots */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
                </div>
              </div>
              
              {/* Project Monospace details */}
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                color: project.glow,
                fontWeight: '600',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '6px',
                transform: 'translateZ(10px)'
              }}>
                PROJECT #{idx + 1}
              </div>
              
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, margin: '0 0 10px 0', lineHeight: 1.3, fontFamily: 'Plus Jakarta Sans, sans-serif', transform: 'translateZ(15px)' }}>
                {project.title}
              </h3>
              
              {/* Description pushes the button down */}
              <p style={{ fontSize: '13.5px', color: theme.muted, lineHeight: 1.5, margin: '0 0 20px 0', flex: 1, fontFamily: 'Outfit, sans-serif', transform: 'translateZ(10px)' }}>
                {project.description}
              </p>
              
              {/* Tech tag list */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '22px', transform: 'translateZ(20px)' }}>
                {project.tech.map((tag, tIdx) => (
                  <span key={tIdx} style={getTagStyle(project.glow)}>
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Full width button */}
              <InteractiveButton 
                theme={theme}
                variant="ghost" 
                style={{ 
                  width: '100%', 
                  justifyContent: 'center',
                  borderColor: theme.border,
                  border: `2px solid ${theme.border}`,
                  padding: '10px 0',
                  borderRadius: '18px',
                  transform: 'translateZ(25px)'
                }}
                onClick={() => window.open('https://github.com/pallavipthk', '_blank')}
              >
                VIEW PROJECT <ExternalLink size={13} style={{ marginLeft: '4px' }} />
              </InteractiveButton>
            </TiltCard>
          );
        })}
      </div>
    </div>
  );
};

// --- EXPERIENCE PAGE ---
const ExperiencePage = ({ theme }) => {
  return (
    <div>
      <SectionHeader label="Chronology" title="Work Experience & Education" theme={theme} />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '30px',
        alignItems: 'start'
      }}>
        {/* Left Column: Timeline */}
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            <Briefcase size={18} style={{ color: theme.accent }} /> Professional Experience
          </h3>
          
          <div style={{ position: 'relative', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Gradient Timeline Bar */}
            <div style={{
              position: 'absolute',
              left: '4px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: `linear-gradient(to bottom, ${theme.accent}, #d8b4fe)`
            }} />
            
            {experienceData.map((job, idx) => (
              <div key={idx} style={{ position: 'relative' }}>
                
                {/* Glow Dot Marker */}
                <div style={{
                  position: 'absolute',
                  left: '-25px',
                  top: '10px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: job.glow,
                  boxShadow: `0 0 12px 4px ${job.glow}`,
                  zIndex: 2
                }} />
                
                <TiltCard glowColor={job.glow} theme={theme} style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '12px', transform: 'translateZ(25px)' }}>
                    <div>
                      <h4 style={{ fontSize: '15.5px', fontWeight: '800', margin: 0, color: theme.text, fontFamily: 'Plus Jakarta Sans, sans-serif', textTransform: 'uppercase' }}>{job.role}</h4>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: job.glow, fontFamily: 'Outfit, sans-serif' }}>{job.company}</span>
                    </div>
                    
                    {/* Period badge */}
                    <span style={{
                      fontSize: '11px',
                      fontFamily: 'JetBrains Mono, monospace',
                      padding: '4px 10px',
                      borderRadius: '30px',
                      border: `1px solid ${theme.border}`,
                      backgroundColor: theme.bgAlt,
                      color: theme.muted,
                      whiteSpace: 'nowrap'
                    }}>
                      {job.period}
                    </span>
                  </div>
                  
                  {/* Bullets with ChevronRight */}
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', transform: 'translateZ(10px)', fontFamily: 'Outfit, sans-serif' }}>
                    {job.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', lineHeight: 1.5, color: theme.muted }}>
                        <ChevronRight size={14} style={{ color: job.glow, marginTop: '2px', flexShrink: 0 }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right Column: Education */}
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            <GraduationCap size={18} style={{ color: theme.accent }} /> Academic Foundation
          </h3>
          
          <TiltCard glowColor="#c084fc" theme={theme}>
            <span style={{
              fontSize: '10px',
              fontFamily: 'JetBrains Mono, monospace',
              color: '#c084fc',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              display: 'block',
              marginBottom: '6px',
              transform: 'translateZ(15px)'
            }}>
              UNIVERSITY PROGRAM
            </span>
            
            <h4 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, margin: '0 0 6px 0', lineHeight: 1.35, fontFamily: 'Plus Jakarta Sans, sans-serif', transform: 'translateZ(20px)' }}>
              B.E. Computer Science Engineering (AI & ML)
            </h4>
            
            <p style={{ fontSize: '14px', color: theme.muted, fontWeight: '500', margin: '0 0 16px 0', fontFamily: 'Outfit, sans-serif', transform: 'translateZ(10px)' }}>
              Thakur Shyamnarayan Engineering College (University of Mumbai)
            </p>
            
            {/* Badge Row */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px', transform: 'translateZ(15px)' }}>
              <span style={{
                fontSize: '11px',
                fontFamily: 'JetBrains Mono, monospace',
                padding: '4px 10px',
                borderRadius: '30px',
                border: '1px solid rgba(192, 132, 252, 0.3)',
                backgroundColor: 'rgba(192, 132, 252, 0.08)',
                color: '#d8b4fe'
              }}>
                2024 – 2028
              </span>
              <span style={{
                fontSize: '11px',
                fontFamily: 'JetBrains Mono, monospace',
                padding: '4px 10px',
                borderRadius: '30px',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                color: '#34d399'
              }}>
                Mumbai, India
              </span>
            </div>
            
            {/* Focus areas tag row */}
            <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: '16px', transform: 'translateZ(25px)' }}>
              <span style={{
                fontSize: '11px',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                color: theme.dim,
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '10px',
                fontWeight: '600'
              }}>
                Key Areas of Focus
              </span>
              
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {["Deep Learning", "NLP", "Machine Learning", "Computer Vision", "Generative AI", "Neural Networks"].map((focus, fIdx) => (
                  <span key={fIdx} style={getTagStyle('#c084fc')}>
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
};

// --- ACHIEVEMENTS PAGE ---
const AchievementsPage = ({ theme }) => {
  return (
    <div>
      <SectionHeader label="Accolades" title="Certifications & Technical Wins" theme={theme} />
      
      {/* 1. Certifications */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{ display: 'flex', justifycontent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: `1px solid ${theme.border}`, paddingBottom: '10px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, margin: 0, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Professional Certifications
          </h3>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: theme.accent, fontWeight: '700' }}>
            COUNT: 12
          </span>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(235px, 1fr))',
          gap: '18px'
        }}>
          {certificationsData.map((cert, idx) => (
            <TiltCard key={idx} glowColor={cert.glow} theme={theme} style={{ padding: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', transform: 'translateZ(25px)' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  backgroundColor: `${cert.glow}1a`,
                  color: cert.glow,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: `0 4px 10px -2px ${cert.glow}4d`
                }}>
                  <Check size={16} strokeWidth={3} />
                </div>
                
                <div>
                  <h4 style={{ fontSize: '13px', fontWeight: '800', color: theme.text, margin: '0 0 3px 0', lineHeight: 1.3, fontFamily: 'Outfit, sans-serif' }}>
                    {cert.title}
                  </h4>
                  <span style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '11px',
                    color: cert.glow,
                    fontWeight: '600'
                  }}>
                    {cert.org}
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
      
      {/* 2. Awards */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: `1px solid ${theme.border}`, paddingBottom: '10px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: theme.text, margin: 0, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Hackathons & Honors
          </h3>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: theme.accent, fontWeight: '700' }}>
            COUNT: 7
          </span>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '18px'
        }}>
          {awardsData.map((award, idx) => (
            <TiltCard key={idx} glowColor={award.glow} theme={theme} style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px', transform: 'translateZ(30px)' }}>
                <span style={{ fontSize: '24px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' }}>{award.emoji}</span>
                
                {/* Winner Pill */}
                <span style={{
                  fontSize: '9px',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontWeight: '700',
                  padding: '3px 8px',
                  borderRadius: '30px',
                  backgroundColor: `${award.glow}1a`,
                  color: award.glow,
                  border: `1px solid ${award.glow}4d`,
                  letterSpacing: '0.5px'
                }}>
                  {award.type}
                </span>
              </div>
              
              <h4 style={{ fontSize: '15px', fontWeight: '800', color: theme.text, margin: '0 0 4px 0', lineHeight: 1.3, fontFamily: 'Plus Jakarta Sans, sans-serif', transform: 'translateZ(15px)' }}>
                {award.title}
              </h4>
              
              <p style={{ fontSize: '13px', color: theme.muted, margin: '0 0 10px 0', lineHeight: 1.4, fontFamily: 'Outfit, sans-serif', transform: 'translateZ(10px)' }}>
                {award.event}
              </p>
              
              <div style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '11px',
                color: theme.dim,
                marginTop: 'auto',
                transform: 'translateZ(20px)'
              }}>
                Issuer: {award.org}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- CONTACT PAGE ---
const ContactPage = ({ theme }) => {
  const [hoverLink, setHoverLink] = useState(null);
  
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minHeight: 'calc(100vh - 280px)' }}>
      <div style={{ width: '100%', maxWidth: '650px' }}>
        <TiltCard glowColor="#ffb3c6" theme={theme} style={{ padding: '36px' }}>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '13px',
            color: theme.accent,
            fontWeight: '600',
            marginBottom: '18px',
            transform: 'translateZ(20px)'
          }}>
            // contact.sh
          </div>
          
          <h3 style={{ fontSize: '24px', fontWeight: '800', color: theme.text, margin: '0 0 14px 0', fontFamily: 'Plus Jakarta Sans, sans-serif', transform: 'translateZ(25px)' }}>
            Connect with me
          </h3>
          
          <p style={{ fontSize: '14.5px', color: theme.muted, lineHeight: 1.6, margin: '0 0 32px 0', fontFamily: 'Outfit, sans-serif', transform: 'translateZ(15px)' }}>
            Have a project in mind, want to collaborate on research, or just say hello? 
            Feel free to connect with me via these official digital channels. Let's build something intelligent.
          </p>
          
          {/* Social Links List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', transform: 'translateZ(30px)' }}>
            {[
              {
                id: 'email',
                label: 'Email Address',
                value: 'itspathak03@gmail.com',
                href: 'mailto:itspathak03@gmail.com',
                color: '#10b981',
                icon: Mail
              },
              {
                id: 'phone',
                label: 'Phone Contact',
                value: '+91-9321734131',
                href: 'tel:+91-9321734131',
                color: '#84cc16',
                icon: Code2
              },
              {
                id: 'linkedin',
                label: 'LinkedIn Profile',
                value: 'LinkedIn/pallavi-pathak',
                href: 'https://www.linkedin.com/in/pallavi-pathak-b73693327/',
                color: '#3b82f6',
                icon: Linkedin
              },
              {
                id: 'github',
                label: 'GitHub Repositories',
                value: 'GitHub/pallavipthk',
                href: 'https://github.com/pallavipthk',
                color: '#ec4899',
                icon: Github
              }
            ].map((social, idx) => {
              const SocialIcon = social.icon;
              const isHovered = hoverLink === social.id;
              
              return (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoverLink(social.id)}
                  onMouseLeave={() => setHoverLink(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textDecoration: 'none',
                    padding: '12px 16px',
                    borderRadius: '20px', // Cute round links
                    border: `2px solid ${isHovered ? social.color : theme.border}`,
                    backgroundColor: isHovered ? `${social.color}0d` : 'transparent',
                    boxShadow: isHovered ? `0 8px 24px -8px ${social.color}66` : 'none',
                    transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    backgroundColor: `${social.color}1a`,
                    color: social.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <SocialIcon size={20} />
                  </div>
                  
                  <div>
                    <span style={{ fontSize: '11px', color: theme.dim, display: 'block', textTransform: 'uppercase', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: '600' }}>
                      {social.label}
                    </span>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: isHovered ? social.color : theme.text,
                      transition: 'color 0.25s ease',
                      fontFamily: 'Outfit, sans-serif'
                    }}>
                      {social.value}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </TiltCard>
      </div>
    </div>
  );
};

// ==========================================
// 5. Main Component Integration
// ==========================================

export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('Home');
  
  const theme = getTheme(isDark);
  
  // Inject Premium Google Fonts and styles
  useEffect(() => {
    if (!document.getElementById('portfolio-fonts')) {
      const link = document.createElement('link');
      link.id = 'portfolio-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap';
      document.head.appendChild(link);
    }
    
    if (!document.getElementById('portfolio-styles')) {
      const style = document.createElement('style');
      style.id = 'portfolio-styles';
      style.textContent = `
        * {
          box-sizing: border-box;
          transition: background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease;
        }
        
        body {
          margin: 0;
          padding: 0;
          font-family: 'Outfit', sans-serif;
          overflow-x: hidden;
        }
        
        /* 3D Floating Animations */
        @keyframes float {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(1deg);
          }
          100% {
            transform: translateY(0px) rotate(0deg);
          }
        }
        
        @keyframes float-reverse {
          0% {
            transform: translateY(0px) rotate(-1deg) scale(0.95);
          }
          50% {
            transform: translateY(18px) rotate(1deg) scale(1);
          }
          100% {
            transform: translateY(0px) rotate(-1deg) scale(0.95);
          }
        }
        
        @keyframes rotate-3d {
          0% {
            transform: rotate(0deg) translateY(0px);
          }
          50% {
            transform: rotate(180deg) translateY(-8px);
          }
          100% {
            transform: rotate(360deg) translateY(0px);
          }
        }
        
        .pc-float-container {
          animation: float 5.5s ease-in-out infinite;
        }
        
        .shape-float {
          animation: float 7.5s ease-in-out infinite alternate;
        }
        
        .shape-float-reverse {
          animation: float-reverse 9s ease-in-out infinite alternate;
        }
        
        .shape-rotate-3d {
          animation: rotate-3d 12s linear infinite;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(99, 102, 241, 0.25);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(99, 102, 241, 0.45);
        }
        
        /* Hide navbar scrollbar but keep functional */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        /* Keyframe animation for page load */
        @keyframes pageIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Pulsing animation */
        @keyframes pulse-ring {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(20, 184, 166, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 8px rgba(20, 184, 166, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(20, 184, 166, 0);
          }
        }
        
        @keyframes pulse-ring-light {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 8px rgba(79, 70, 229, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(79, 70, 229, 0);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);
  
  const renderActivePage = () => {
    switch (activeTab) {
      case 'Home':
        return <HomePage navigateTo={setActiveTab} theme={theme} isDark={isDark} />;
      case 'About':
        return <AboutPage theme={theme} />;
      case 'Skills':
        return <SkillsPage theme={theme} />;
      case 'Projects':
        return <ProjectsPage theme={theme} />;
      case 'Experience':
        return <ExperiencePage theme={theme} />;
      case 'Achievements':
        return <AchievementsPage theme={theme} />;
      case 'Contact':
        return <ContactPage theme={theme} />;
      default:
        return <HomePage navigateTo={setActiveTab} theme={theme} isDark={isDark} />;
    }
  };
  
  const tabs = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact'];
  
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: theme.bg,
      color: theme.text,
      transition: 'background-color 0.35s ease, color 0.35s ease',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Sticky Header Navbar */}
      <header style={{
        position: 'sticky',
        top: 0,
        height: '54px',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        backgroundColor: theme.navBg,
        borderBottom: `1px solid ${theme.border}`,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 24px',
        boxSizing: 'border-box'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '1100px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          {/* Logo with Small Image */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => setActiveTab('Home')}>
            <img src="avatar.jpg" alt="PP" style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              border: `1.5px solid ${theme.accent}`,
              objectFit: 'cover'
            }} />
            <span style={{
              fontSize: '18px',
              fontWeight: '800',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              backgroundImage: theme.grad,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              letterSpacing: '-0.5px',
              transition: 'none'
            }}>PP</span>
          </div>
          
          {/* Desktop Tabs */}
          <nav className="no-scrollbar" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            overflowX: 'auto',
            flex: 1,
            justifyContent: 'center',
            margin: '0 20px',
          }}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                  }}
                  style={{
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                    fontSize: '12.5px',
                    fontWeight: '800',
                    padding: '6px 16px',
                    backgroundColor: isActive ? theme.accent : 'transparent',
                    color: isActive ? '#ffffff' : theme.muted,
                    border: 'none',
                    borderRadius: '24px', // Cute rounded pill tabs
                    cursor: 'pointer',
                    transform: isActive ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: isActive ? `0 8px 20px -6px ${theme.accent}66` : 'none',
                    transition: 'all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Bouncy!
                    whiteSpace: 'nowrap',
                    margin: '0 2px',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </nav>
          
          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsDark(!isDark)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'transparent',
              border: `2px solid ${theme.border}`,
              color: theme.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              outline: 'none',
              boxShadow: `0 4px 10px rgba(0,0,0,0.05)`
            }}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>
      
      {/* Main Content Area */}
      <main style={{
        flex: 1,
        width: '100%',
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '72px 24px',
        boxSizing: 'border-box',
      }}>
        {/* Animated Wrapper Container */}
        <div 
          key={activeTab}
          style={{
            animation: 'pageIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            width: '100%',
          }}
        >
          {renderActivePage()}
        </div>
      </main>
    </div>
  );
}
