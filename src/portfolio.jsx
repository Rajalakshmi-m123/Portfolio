import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Database, Brain, Award, Briefcase, GraduationCap, ChevronDown, Sparkles, Cpu, Zap } from 'lucide-react';

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: "Medical Insurance Fraud Detection",
      description: "Advanced ML system using ensemble models to detect fraudulent insurance claims with 90%+ accuracy",
      tech: ["Python", "XGBoost", "CatBoost", "Random Forest"],
      highlights: ["90%+ Accuracy", "15 Engineered Features", "ROC-AUC Optimization"],
      icon: Brain,
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "Event Management System",
      description: "Full-stack web application with role-based access control, dynamic dashboards, and seamless user experience",
      tech: ["React", "Django", "SQLite"],
      highlights: ["Role-Based Access", "Responsive Design", "Real-time Updates"],
      icon: Code,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Emergency Location Sender",
      description: "Hackathon-winning GPS-based emergency location sharing application for rapid response scenarios",
      tech: ["Web Technologies", "GPS API", "Real-time Data"],
      highlights: ["TinkerHub Hackathon", "Team Collaboration", "GPS Integration"],
      icon: Zap,
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const skills = {
    "Programming": ["Python", "C", "SQL"],
    "Machine Learning": ["Data Preprocessing", "Model Training", "Model Evaluation", "Ensemble Methods"],
    "Data & Analytics": ["Power BI", "Excel", "Google Colab", "Pandas", "NumPy"],
    "Web Development": ["React", "SQLite"]
  };

  const certifications = [
    "Python for Data Science – NPTEL",
    "Data Fundamentals – IBM SkillsBuild",
    "Exploring Emerging Technologies – IBM SkillsBuild",
    "Project Management Fundamentals – IBM SkillsBuild",
    "Linguaskill (B2 Level) – Cambridge English"
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,1),rgba(0,0,0,1))]"></div>
        <div className="absolute inset-0" style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.15), transparent 25%)`
        }}></div>
        <div className="absolute inset-0 opacity-30">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-blue-500 rounded-full animate-pulse"
              style={{
                width: Math.random() * 3 + 'px',
                height: Math.random() * 3 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animationDelay: Math.random() * 3 + 's',
                animationDuration: Math.random() * 3 + 2 + 's'
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Futuristic Grid Overlay */}
      <div className="fixed inset-0 z-0 opacity-20" style={{
        backgroundImage: `
          linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="relative z-10">
        {/* Futuristic Navigation */}
        <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-xl z-50 border-b border-cyan-500/30">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Cpu className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                RAJALAKSHMI.M
              </span>
            </div>
            <div className="hidden md:flex gap-6">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="relative px-4 py-2 text-cyan-300 hover:text-cyan-400 transition-all duration-300 group"
                >
                  <span className="relative z-10">{item}</span>
                  <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 rounded-lg transition-all duration-300"></div>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></div>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-6xl mx-auto text-center w-full">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-6 backdrop-blur-sm">
                <Sparkles size={16} className="text-cyan-400" />
                <span className="text-cyan-300 text-sm">AVAILABLE FOR OPPORTUNITIES</span>
              </div>
              
              <h1 className="text-7xl md:text-9xl font-black mb-6 relative">
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent blur-2xl opacity-50">
                  RAJALAKSHMI M
                </span>
                <span className="relative bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  RAJALAKSHMI M
                </span>
              </h1>
              
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-500"></div>
                <p className="text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 font-light">
                  ASPIRING SOFTWARE ENGINEER
                </p>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-500"></div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
                Computer Science undergraduate with a strong interest in data analytics and machine learning. Experienced in data preprocessing, model building, and visualization through academic projects and an R&D internship. Skilled in Python, SQL, and Power BI, with a passion for solving real-world problems using data-driven approaches.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center mb-16">
              <a href="mailto:rajalakshmim660@gmail.com" className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center gap-2 text-white font-semibold">
                  <Mail size={20} />
                  INITIALIZE CONTACT
                </div>
              </a>
              <a href="https://github.com/Rajalakshmi-m123" target="_blank" rel="noopener noreferrer" className="group px-8 py-4 border-2 border-cyan-500/50 rounded-lg hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300">
                <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                  <Github size={20} />
                  GITHUB
                </div>
              </a>
              <a href="https://linkedin.com/in/rajalakshmi--m" target="_blank" rel="noopener noreferrer" className="group px-8 py-4 border-2 border-cyan-500/50 rounded-lg hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300">
                <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                  <Linkedin size={20} />
                  LINKEDIN
                </div>
              </a>
            </div>

            <button onClick={() => scrollToSection('about')} className="animate-bounce">
              <ChevronDown size={40} className="text-cyan-400" />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center px-6 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl md:text-6xl font-black mb-16 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                SYSTEM PROFILE
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300">
                  <GraduationCap className="text-cyan-400 mb-4" size={48} />
                  <h3 className="text-2xl font-bold mb-6 text-cyan-300">EDUCATION.LOG</h3>
                  <div className="space-y-6">
                    <div className="pl-4 border-l-2 border-cyan-500/50">
                      <p className="text-cyan-300 font-bold text-lg">BTech</p>
                      <p className="text-gray-400">Muthoot Institute of Technology and Science</p>
                      <p className="text-cyan-400 font-mono">CGPA: 8.3/10 | 2022-2026</p>
                    </div>
                    <div className="pl-4 border-l-2 border-blue-500/50">
                      <p className="text-cyan-300 font-bold text-lg">Senior Secondary (XII)</p>
                      <p className="text-gray-400">St. Teresa's Anglo Indian School</p>
                      <p className="text-cyan-400 font-mono">98.25%</p>
                    </div>
                    <div className="pl-4 border-l-2 border-purple-500/50">
                      <p className="text-cyan-300 font-bold text-lg">Secondary (X)</p>
                      <p className="text-gray-400">Chinmaya Vidyalaya</p>
                      <p className="text-cyan-400 font-mono">93.2%</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300">
                  <Award className="text-blue-400 mb-4" size={48} />
                  <h3 className="text-2xl font-bold mb-6 text-blue-300">CREDENTIALS.DB</h3>
                  <div className="space-y-3">
                    {certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-start gap-3 group/item">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 group-hover/item:animate-ping"></div>
                        <p className="text-gray-300 group-hover/item:text-cyan-300 transition-colors duration-300">{cert}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="min-h-screen flex items-center px-6 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl md:text-6xl font-black mb-16 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                WORK.HISTORY
              </span>
            </h2>
            <div className="relative">
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 md:ml-auto md:w-1/2"></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 md:ml-auto md:w-1/2 md:pl-12">
                  <div className="absolute left-0 md:left-[-1.75rem] top-8 w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg border-4 border-black flex items-center justify-center">
                    <Briefcase size={16} className="text-white" />
                  </div>
                  <div className="inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-300 text-xs font-mono mb-4">
                    MAY 2025 – JUNE 2025
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-cyan-300">R&D DIVISION INTERN</h3>
                  <p className="text-blue-300 font-semibold mb-4">PanApps International Pvt Ltd | Ernakulam</p>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2"></div>
                      <span>Conducted comprehensive exploratory data analysis to uncover insights from complex datasets</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2"></div>
                      <span>Developed advanced data visualizations to communicate findings effectively</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2"></div>
                      <span>Applied cutting-edge machine learning techniques for prediction and classification tasks</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen flex items-center px-6 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl md:text-6xl font-black mb-16 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                PROJECTS.ARRAY
              </span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {projects.map((project, idx) => {
                const Icon = project.icon;
                return (
                  <div key={idx} className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                    <div className="relative bg-gray-900/70 backdrop-blur-xl p-6 rounded-2xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 h-full">
                      <div className={`inline-flex p-3 bg-gradient-to-br ${project.gradient} rounded-lg mb-4`}>
                        <Icon className="text-white" size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-cyan-300">{project.title}</h3>
                      <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-xs text-cyan-300 font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="space-y-2 pt-4 border-t border-cyan-500/20">
                        {project.highlights.map((highlight, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                            <div className={`w-1.5 h-1.5 bg-gradient-to-r ${project.gradient} rounded-full`}></div>
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen flex items-center px-6 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-5xl md:text-6xl font-black mb-16 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                TECH.STACK
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(skills).map(([category, items], idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  <div className="relative bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300">
                    <h3 className="text-2xl font-bold mb-4 text-cyan-300 font-mono">{category.toUpperCase()}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill, i) => (
                        <div key={i} className="group/skill relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-0 group-hover/skill:opacity-50 transition-opacity duration-300"></div>
                          <span className="relative block px-4 py-2 bg-gray-800/80 border border-cyan-500/30 group-hover/skill:border-cyan-400 rounded-lg text-cyan-100 transition-all duration-300">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center px-6 py-20">
          <div className="max-w-5xl mx-auto w-full text-center">
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                CONNECT.PROTOCOL
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Open to discussing new opportunities, innovative projects, or potential collaborations.
              Let's build the future together.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <a href="mailto:rajalakshmim660@gmail.com" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-cyan-500/30 group-hover:border-cyan-400/50 transition-all duration-300">
                  <Mail className="mx-auto mb-3 text-cyan-400" size={40} />
                  <p className="text-sm text-gray-500 font-mono">EMAIL.ADDR</p>
                  <p className="text-cyan-300 text-sm">rajalakshmim660@gmail.com</p>
                </div>
              </a>
              <a href="tel:6238876300" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-blue-500/30 group-hover:border-blue-400/50 transition-all duration-300">
                  <Phone className="mx-auto mb-3 text-blue-400" size={40} />
                  <p className="text-sm text-gray-500 font-mono">PHONE.NUM</p>
                  <p className="text-blue-300 font-mono">+91 6238876300</p>
                </div>
              </a>
              <a href="https://linkedin.com/in/rajalakshmi-m" target="_blank" rel="noopener noreferrer" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="relative bg-gray-900/50 backdrop-blur-xl p-6 rounded-2xl border border-purple-500/30 group-hover:border-purple-400/50 transition-all duration-300">
                  <Linkedin className="mx-auto mb-3 text-purple-400" size={40} />
                  <p className="text-sm text-gray-500 font-mono">NETWORK.ID</p>
                  <p className="text-purple-300">Connect with me</p>
                </div>
              </a>
            </div>
            <div className="border-t border-cyan-500/20 pt-8">
              <p className="text-gray-600 font-mono text-sm">© 2026 RAJALAKSHMI.M — CRAFTED WITH PRECISION</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}