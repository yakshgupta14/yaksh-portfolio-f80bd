
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Menu, X, ChevronDown, Code, Sparkles, Rocket, Zap } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const particleArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4
    }));
    setParticles(particleArray);

    const style = document.createElement('style');
    style.textContent = `
      @keyframes gradient-flow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      @keyframes slide-up {
        from { opacity: 0; transform: translateY(40px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes slide-in-left {
        from { opacity: 0; transform: translateX(-50px); }
        to { opacity: 1; transform: translateX(0); }
      }

      @keyframes slide-in-right {
        from { opacity: 0; transform: translateX(50px); }
        to { opacity: 1; transform: translateX(0); }
      }

      @keyframes slide-down {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes pop-in {
        0% { opacity: 0; transform: scale(0.5); }
        80% { transform: scale(1.1); }
        100% { opacity: 1; transform: scale(1); }
      }
      
      @keyframes float-complex {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        25% { transform: translateY(-20px) rotate(5deg); }
        50% { transform: translateY(-10px) rotate(0deg); }
        75% { transform: translateY(-20px) rotate(-5deg); }
      }

      @keyframes bounce-slow {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }

      @keyframes bounce-continuous {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-15px); }
      }

      @keyframes spin-slow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      @keyframes pulse-slow {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 1; }
      }

      @keyframes pulse-glow {
        0%, 100% { opacity: 1; text-shadow: 0 0 10px currentColor; }
        50% { opacity: 0.8; text-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
      }

      @keyframes heartbeat {
        0%, 100% { transform: scale(1); }
        10%, 30% { transform: scale(1.1); }
        20%, 40% { transform: scale(0.9); }
      }

      @keyframes particle {
        0% { transform: translateY(0) translateX(0); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
    setActiveSection(id);
  };

  const skills = [
    { name: 'Python', icon: '🐍', color: 'from-yellow-400 to-blue-500' },
    { name: 'SQL', icon: '💾', color: 'from-orange-400 to-red-500' },
    { name: 'JavaScript', icon: '⚡', color: 'from-yellow-300 to-yellow-600' },
    { name: 'MySQL', icon: '🗄️', color: 'from-blue-400 to-cyan-500' },
    { name: 'Linux', icon: '🐧', color: 'from-gray-400 to-gray-700' },
    { name: 'Git', icon: '📚', color: 'from-orange-500 to-red-600' },
    { name: 'AWS', icon: '☁️', color: 'from-orange-400 to-yellow-500' },
    { name: 'MongoDB', icon: '🍃', color: 'from-green-400 to-emerald-600' },
    { name: 'Kubernetes', icon: '☸️', color: 'from-blue-500 to-indigo-600' },
    { name: 'Docker', icon: '🐳', color: 'from-blue-400 to-blue-600' },
    { name: 'Postman', icon: '📮', color: 'from-orange-400 to-orange-600' },
    { name: 'PHP', icon: '🐘', color: 'from-purple-400 to-indigo-500' },
    { name: 'VS Code', icon: '💻', color: 'from-blue-500 to-cyan-400' },
    { name: 'Machine Learning', icon: '🤖', color: 'from-purple-400 to-pink-500' },
    { name: 'NLP', icon: '🧠', color: 'from-pink-400 to-rose-500' }
  ];

  const projects = [
    {
      title: 'AI Chat Bot',
      period: 'February 2024 - April 2025',
      location: 'Bengaluru',
      description: 'Developed a Python-based intelligent chatbot using NLP (NLTK, spaCy) and machine learning (TensorFlow) to answer user queries and improve over time with self-learning capabilities.',
      tech: ['Python', 'NLP', 'TensorFlow', 'NLTK', 'spaCy'],
      gradient: 'from-cyan-500 via-blue-500 to-purple-600',
      icon: '🤖'
    },
    {
      title: 'Algo Expo',
      period: 'April 2024 - May 2025',
      location: 'Bengaluru',
      description: 'Created a web-based platform (JavaScript, HTML/CSS, D3.js) that replicates LeetCode with real-time algorithm execution, code visualization, and AI chatbot suggestions for debugging and optimization.',
      tech: ['JavaScript', 'HTML/CSS', 'D3.js', 'AI'],
      gradient: 'from-green-400 via-emerald-500 to-teal-600',
      icon: '📊'
    },
    {
      title: 'Surge Price Model',
      period: 'May 2025 - Present',
      location: 'Bengaluru',
      description: 'Built a surge pricing model using Python and machine learning (scikit-learn, pandas) to dynamically adjust ride fares based on factors like demand, location, and time, optimizing price fairness during peak times.',
      tech: ['Python', 'Machine Learning', 'scikit-learn', 'pandas'],
      gradient: 'from-orange-400 via-red-500 to-pink-600',
      icon: '📈'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden relative">
      <div className="fixed inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animation: `particle ${particle.duration}s linear ${particle.delay}s infinite`
            }}
          />
        ))}
      </div>

      <div
        className="fixed w-96 h-96 pointer-events-none z-50 blur-3xl opacity-20 transition-all duration-300"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)'
        }}
      />

      <nav className="fixed top-0 w-full bg-slate-950/60 backdrop-blur-xl z-50 border-b border-cyan-500/30 shadow-lg shadow-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              <Sparkles className="inline-block mr-2 text-cyan-400" size={24} style={{animation: 'spin-slow 8s linear infinite'}} />
              YG
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-cyan-400 transition-all duration-300 hover:scale-110 relative group ${
                    activeSection === item ? 'text-cyan-400' : ''
                  }`}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            <button
              className="md:hidden hover:rotate-180 transition-transform duration-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-cyan-500/20" style={{animation: 'slide-down 0.3s ease-out'}}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'projects', 'skills', 'contact'].map((item, idx) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 capitalize hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-purple-500/20 rounded-md transition-all duration-300 hover:translate-x-2"
                  style={{animation: `slide-up 0.5s ease-out ${idx * 0.1}s backwards`}}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" style={{animation: 'pulse-slow 4s ease-in-out infinite'}}></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8" style={{animation: 'float-complex 6s ease-in-out infinite'}}>
            <div className="w-40 h-40 mx-auto bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-6xl font-bold shadow-2xl shadow-purple-500/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-75 blur-xl" style={{animation: 'spin-slow 10s linear infinite'}}></div>
              <span className="relative z-10 text-white group-hover:scale-110 transition-transform duration-300">YG</span>
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent" style={{backgroundSize: '200% auto', animation: 'gradient-flow 3s linear infinite'}}>
            Yaksh Gupta
          </h1>
          <div className="overflow-hidden mb-8">
            <p className="text-2xl md:text-3xl text-gray-300 mb-2" style={{animation: 'slide-in-right 0.8s ease-out'}}>
              <Code className="inline-block mr-2 text-cyan-400" style={{animation: 'bounce-slow 2s ease-in-out infinite'}} />
              B.Tech CSE Student
            </p>
            <p className="text-2xl md:text-3xl text-gray-300 mb-2" style={{animation: 'slide-in-left 0.8s ease-out 0.2s backwards'}}>
              <Rocket className="inline-block mr-2 text-purple-400" style={{animation: 'bounce-slow 2s ease-in-out 0.2s infinite'}} />
              AI & ML Enthusiast
            </p>
            <p className="text-2xl md:text-3xl text-gray-300" style={{animation: 'slide-in-right 0.8s ease-out 0.4s backwards'}}>
              <Zap className="inline-block mr-2 text-pink-400" style={{animation: 'bounce-slow 2s ease-in-out 0.4s infinite'}} />
              Full Stack Developer
            </p>
          </div>
          <div className="flex justify-center space-x-6 mb-12" style={{animation: 'fade-in-up 0.8s ease-out 0.6s backwards'}}>
            {[
              { Icon: Github, href: 'https://github.com/yakshgupta181', color: 'hover:text-cyan-400' },
              { Icon: Linkedin, href: 'https://linkedin.com', color: 'hover:text-purple-400' },
              { Icon: Mail, href: 'mailto:yakshgupta181@gmail.com', color: 'hover:text-pink-400' },
              { Icon: Phone, href: 'tel:9265354587', color: 'hover:text-yellow-400' }
            ].map(({ Icon, href, color }, idx) => (
              <a
                key={idx}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`${color} transition-all duration-300 hover:scale-125 hover:rotate-12`}
                style={{animation: `pop-in 0.6s ease-out ${0.7 + idx * 0.1}s backwards`}}
              >
                <Icon size={32} />
              </a>
            ))}
          </div>
          <button
            onClick={() => scrollToSection('about')}
            className="inline-block group"
            style={{animation: 'bounce-continuous 2s ease-in-out infinite'}}
          >
            <ChevronDown size={40} className="text-cyan-400 group-hover:text-purple-400 transition-colors duration-300" />
          </button>
        </div>
      </section>

      <section id="about" className={`min-h-screen flex items-center px-4 py-20 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-4xl mx-auto relative">
          <h2 className="text-5xl md:text-7xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent" style={{backgroundSize: '200% auto', animation: 'gradient-flow 3s linear infinite'}}>
            About Me
          </h2>
          <div className="bg-gradient-to-br from-slate-900/80 via-purple-900/40 to-slate-900/80 backdrop-blur-xl rounded-3xl p-8 border-2 border-cyan-500/30 shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500 hover:scale-[1.02] hover:border-purple-500/50 relative overflow-hidden group" style={{animation: 'slide-up 0.8s ease-out'}}>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{animation: 'pulse-slow 4s ease-in-out infinite'}}></div>
            <div className="relative z-10">
              <div className="mb-6" style={{animation: 'fade-in-up 0.8s ease-out'}}>
                <h3 className="text-3xl font-semibold mb-3 text-cyan-300 flex items-center">
                  <span className="text-4xl mr-3" style={{animation: 'bounce-slow 2s ease-in-out infinite'}}>🎓</span>
                  Education
                </h3>
                <p className="text-2xl mb-2 font-semibold text-white">B.Tech in Computer Science Engineering</p>
                <p className="text-gray-300 text-lg">Jain University (Class of 2026)</p>
                <p className="text-purple-400 font-bold text-xl mt-3" style={{animation: 'pulse-glow 2s ease-in-out infinite'}}>CGPA: 8</p>
              </div>
              <div className="border-t-2 border-cyan-500/30 pt-6" style={{animation: 'fade-in-up 0.8s ease-out 0.2s backwards'}}>
                <p className="text-lg text-gray-200 leading-relaxed mb-4">
                  Motivated CSE student at Jain University with core expertise in <span className="text-cyan-400 font-bold bg-cyan-400/10 px-2 py-1 rounded">Python</span> and 
                  working knowledge of <span className="text-purple-400 font-bold bg-purple-400/10 px-2 py-1 rounded">JavaScript</span>. Specializing in full stack software 
                  development, <span className="text-pink-400 font-bold bg-pink-400/10 px-2 py-1 rounded">machine learning</span>, and web development. 
                </p>
                <p className="text-lg text-gray-200 leading-relaxed">
                  Passionate about solving complex problems, continuously learning new technologies, and contributing to impactful 
                  projects—demonstrated through building an AI chatbot, an algorithm visualization platform, and a surge pricing model.
                </p>
                <p className="text-xl text-gray-100 leading-relaxed mt-4 p-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl border-l-4 border-pink-500" style={{animation: 'slide-in-left 0.8s ease-out 0.4s backwards'}}>
                  🎯 Seeking a <span className="text-pink-400 font-bold text-2xl">summer 2025 internship</span> to apply analytical skills and 
                  Agile methodologies toward innovative software solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className={`min-h-screen px-4 py-20 transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent" style={{backgroundSize: '200% auto', animation: 'gradient-flow 3s linear infinite'}}>
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${project.gradient} p-0.5 rounded-3xl hover:scale-105 transition-all duration-500 group hover:rotate-1`}
                style={{animation: `slide-up 0.8s ease-out ${index * 0.2}s backwards`}}
              >
                <div className="bg-slate-950 rounded-3xl p-6 h-full hover:bg-slate-900 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-6xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 group-hover:rotate-12">
                    {project.icon}
                  </div>
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">{project.title}</h3>
                    <ExternalLink className="text-gray-400 hover:text-cyan-400 cursor-pointer transition-all duration-300 hover:scale-125 hover:rotate-45" size={22} />
                  </div>
                  <p className="text-sm text-gray-300 mb-2 flex items-center">
                    <span className="mr-2">📅</span>
                    {project.period}
                  </p>
                  <p className="text-sm text-cyan-400 mb-4 flex items-center font-semibold">
                    <span className="mr-2">📍</span>
                    {project.location}
                  </p>
                  <p className="text-gray-200 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 rounded-full text-sm text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 hover:scale-110 cursor-pointer">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className={`min-h-screen flex items-center px-4 py-20 transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent" style={{backgroundSize: '200% auto', animation: 'gradient-flow 3s linear infinite'}}>
            Technical Skills
          </h2>
          <div className="bg-gradient-to-br from-slate-900/80 via-purple-900/40 to-slate-900/80 backdrop-blur-xl rounded-3xl p-10 border-2 border-cyan-500/30 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5" style={{animation: 'pulse-slow 4s ease-in-out infinite'}}></div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className={`group bg-gradient-to-br ${skill.color} p-0.5 rounded-2xl hover:scale-110 transition-all duration-500 cursor-pointer hover:rotate-3`}
                  style={{animation: `pop-in 0.6s ease-out ${index * 0.05}s backwards`}}
                >
                  <div className="bg-slate-950 rounded-2xl p-4 text-center h-full hover:bg-slate-900 transition-all duration-300 flex flex-col items-center justify-center">
                    <span className="text-4xl mb-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                      {skill.icon}
                    </span>
                    <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {skill.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className={`min-h-screen flex items-center px-4 py-20 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-16 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent" style={{backgroundSize: '200% auto', animation: 'gradient-flow 3s linear infinite'}}>
            Get In Touch
          </h2>
          <div className="bg-gradient-to-br from-slate-900/80 via-purple-900/40 to-slate-900/80 backdrop-blur-xl rounded-3xl p-12 border-2 border-cyan-500/30 shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500 hover:scale-[1.02] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{animation: 'pulse-slow 4s ease-in-out infinite'}}></div>
            <div className="relative z-10">
              <p className="text-2xl text-gray-200 mb-10 leading-relaxed" style={{animation: 'fade-in-up 0.8s ease-out'}}>
                I'm currently looking for <span className="text-cyan-400 font-bold text-3xl" style={{animation: 'pulse-glow 2s ease-in-out infinite'}}>summer 2025 internship</span> opportunities! 
                <br />
                Whether you have a question or just want to say hi, feel free to reach out.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <a href="mailto:yakshgupta181@gmail.com" 
                   className="flex items-center justify-center space-x-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/40 hover:to-purple-500/40 rounded-2xl p-5 border-2 border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-300 hover:scale-110 group"
                   style={{animation: 'slide-in-left 0.8s ease-out 0.2s backwards'}}>
                  <Mail className="text-cyan-400 group-hover:rotate-12 transition-transform duration-300" size={24} />
                  <span className="text-lg">yakshgupta181@gmail.com</span>
                </a>
                <a href="tel:9265354587"
                   className="flex items-center justify-center space-x-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/40 hover:to-pink-500/40 rounded-2xl p-5 border-2 border-purple-500/30 hover:border-purple-500/60 transition-all duration-300 hover:scale-110 group"
                   style={{animation: 'slide-in-right 0.8s ease-out 0.2s backwards'}}>
                  <Phone className="text-purple-400 group-hover:rotate-12 transition-transform duration-300" size={24} />
                  <span className="text-lg">9265354587</span>
                </a>
              </div>
              <div className="flex justify-center space-x-8" style={{animation: 'fade-in-up 0.8s ease-out 0.4s backwards'}}>
                {[
                  { Icon: Github, href: 'https://github.com/yakshgupta181', gradient: 'from-cyan-500 to-blue-500' },
                  { Icon: Linkedin, href: 'https://linkedin.com', gradient: 'from-purple-500 to-pink-500' }
                ].map(({ Icon, href, gradient }, idx) => (
                  <a
                    key={idx}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-5 bg-gradient-to-br ${gradient} rounded-2xl hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-2xl`}
                    style={{animation: `pop-in 0.6s ease-out ${0.5 + idx * 0.1}s backwards`}}
                  >
                    <Icon size={32} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950/80 backdrop-blur-xl border-t-2 border-cyan-500/30 py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5" style={{animation: 'pulse-slow 4s ease-in-out infinite'}}></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <p className="text-gray-300 text-lg mb-2">
            © 2025 Yaksh Gupta. Built with <span className="text-pink-500" style={{animation: 'pulse-glow 2s ease-in-out infinite'}}>React</span> & <span className="text-cyan-400" style={{animation: 'pulse-glow 2s ease-in-out infinite'}}>Tailwind CSS</span>
          </p>
          <p className="text-lg text-purple-400 flex items-center justify-center">
            Designed with <span className="text-2xl mx-2" style={{animation: 'heartbeat 1.5s ease-in-out infinite'}}>💜</span> for innovation
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
