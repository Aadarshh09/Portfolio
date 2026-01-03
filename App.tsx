import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  Sparkles, 
  Mail, 
  ChevronRight, 
  Github, 
  Linkedin, 
  Phone, 
  GraduationCap, 
  Code, 
  Cpu,
  Database,
  Cloud,
  Rocket,
  Bot,
  ExternalLink,
  X
} from 'lucide-react';

// --- Data for Sections ---
const navLinks = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];

const socialLinks = [
  { name: 'LinkedIn', icon: <Linkedin size={20} />, href: "https://linkedin.com/in/adarsh-singh-upes" },
  { name: 'GitHub', icon: <Github size={20} />, href: "https://github.com/Aadarshh09" },
  { name: 'Email', icon: <Mail size={20} />, href: "mailto:adarsh.workk09@gmail.com" },
  { name: 'Phone', icon: <Phone size={20} />, href: "tel:+918756669251" }
];

const skills = [
    { name: "Java", icon: <Code size={32} /> },
    { name: "JavaScript", icon: <Code size={32} /> },
    { name: "React", icon: <Code size={32} /> },
    { name: "Node.js", icon: <Code size={32} /> },
    { name: "Express", icon: <Code size={32} /> },
    { name: "MongoDB", icon: <Database size={32} /> },
    { name: "MySQL", icon: <Database size={32} /> },
    { name: "RESTful APIs", icon: <Cloud size={32} /> },
    { name: "Firebase", icon: <Database size={32} /> },
    { name: "Git / GitHub", icon: <Github size={32} /> },
];

const projects = [
    {
        title: "SkillUp - Full Stack Ed-Tech Platform",
        description: "Built a scalable online learning platform enabling course creation, enrollment, secure payments, progress tracking, and instructor analytics. (Oct 2025)",
        tags: ["MERN", "JWT", "AI LLM", "REST APIs", "React", "Node.js", "MongoDB"],
        link: "#",
        repo: "https://github.com/Aadarshh09/SkillUp.git",
        contributions: [
          "Built MERN stack ed-tech platform with JWT authentication and role-based dashboards, designing 10+ RESTful API endpoints.",
          "Integrated AI-powered virtual tutor using a pre-trained LLM, resolving 85% of student queries automatically.",
        ]
    },

    {
        title: "Food App - Team Lead",
        description: "Developed a full-featured Android food ordering application connecting customers with 10+ local restaurants, reducing customer wait times by 20%, and supporting multiple ordering and delivery workflows. (Apr 2024)",
        tags: ["Android Studio", "Java", "REST APIs", "SQL"],
        link: "#",
        repo: "https://github.com/Aadarshh09/Food_Application.git",
        contributions: [
          "Led a team of 4 developers — designed frontend interfaces, implemented backend services and REST API integrations, and managed database operations.",
          "Implemented dine-in, scheduled takeaway, and instant pickup features with restaurant-managed delivery, improving operational flexibility."
        ]
    },
    {
        title: "This Portfolio Website",
        description: "Built with React, TypeScript, and Tailwind CSS to showcase my skills and projects in a modern and engaging way. Features smooth scrolling, active section highlighting, and a responsive design.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
        link: "#",
        repo: "https://github.com/Aadarshh09/Portfolio"
    },
    {
        title: "Automated Expense Tracker",
        description: "A cross-platform mobile app that uses OCR to automatically scan receipts and categorize expenses, simplifying personal finance management.",
        tags: ["React Native", "Firebase", "Google Cloud Vision", "OCR"],
        link: "#",
        repo: "https://github.com/Aadarshh09/Expensely.git"
    }
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionRefs = {
    home: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    skills: useRef<HTMLElement>(null),
    experience: useRef<HTMLElement>(null),
    projects: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  };
  const mouseGradientRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    sectionRefs[id as keyof typeof sectionRefs].current?.scrollIntoView({
        behavior: 'smooth'
    });
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const gradient = mouseGradientRef.current;
      if (gradient) {
        const { clientX, clientY } = e;
        gradient.style.background = `radial-gradient(600px at ${clientX}px ${clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Combined IntersectionObserver effect for animations and active section
  useEffect(() => {
    const activeSectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );

    const animationObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const refs = Object.values(sectionRefs);
    refs.forEach((ref) => {
      if (ref.current) {
        activeSectionObserver.observe(ref.current);
        animationObserver.observe(ref.current);
      }
    });

    return () => {
      activeSectionObserver.disconnect();
      animationObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-900)] text-white font-sans selection:bg-[var(--neon-cyan)]/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="bg-container">
        <div className="bg-gradient"></div>
        <div className="mouse-gradient" ref={mouseGradientRef}></div>
        <div className="bg-pattern"></div>
      </div>

      {/* Navigation */}
      <nav id="navbar" className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container max-w-7xl mx-auto px-6 py-3 flex justify-between items-center glass">
          <h1 className="logo text-2xl font-display font-bold neon">
            Aadarshh
          </h1>
          
          <div className="hidden md:flex gap-8">
            {navLinks.map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item)}
                className={`nav-link text-gray-400 hover:text-cyan-400 capitalize transition-all ${activeSection === item ? 'active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>

          <button aria-label="Toggle navigation" aria-expanded={isMenuOpen} aria-controls="mobile-menu" className="md:hidden text-cyan-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMenuOpen && (
          <div id="mobile-menu" role="menu" aria-label="Mobile navigation" className="md:hidden mobile-menu active">
            {navLinks.map((item) => (
              <button 
                key={item} 
                role="menuitem"
                onClick={() => scrollToSection(item)}
                className="mobile-link focus-ring"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" ref={sectionRefs.home} className="hero-section min-h-screen flex items-center justify-center pt-20">
        <div className="hero-content text-center max-w-4xl px-6">
          <div className="badge inline-flex items-center gap-2 px-4 py-2 glass text-cyan-300 rounded-full text-sm font-medium mb-6 animate-bounce">
            <Sparkles size={16} />
            <span>Full Stack Developer</span>
          </div>
          <h2 className="hero-title text-6xl md:text-8xl font-display font-bold leading-tight mb-6 neon">
            Building the Future,<br />One Line at a Time
          </h2>
          <p className="hero-description text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Crafting AI-powered solutions that don't just work—they transform workflows, eliminate bottlenecks, and scale effortlessly.
          </p>
          <div className="hero-buttons flex justify-center gap-4 flex-wrap mb-12">
            <a href="mailto:adarsh.workk09@gmail.com" className="btn btn-primary glass px-8 py-3 rounded-lg font-medium flex items-center gap-2 hover:shadow-[0_10px_30px_rgba(0,245,255,0.12)] transition-all transform hover:scale-105 focus-ring">
              <Mail size={18} />
              <span>Let's Connect</span>
              <ChevronRight size={18} />
            </a>
            <a href="https://github.com/Aadarshh09" target="_blank" rel="noopener noreferrer" className="btn btn-secondary glass px-8 py-3 rounded-lg font-medium flex items-center gap-2 hover:shadow-[0_10px_30px_rgba(255,77,210,0.08)] transition-all transform hover:scale-105 focus-ring">
              <Github size={18} />
              <span>View Work</span>
            </a>
          </div>
          <div className="social-links flex justify-center gap-6">
            {[
              ...socialLinks
            ].map((social, i) => (
              <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="social-link p-3 glass rounded-lg text-cyan-400 hover:scale-110 transition-transform focus-ring">
                {social.icon}
              </a> 
            ))}
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" ref={sectionRefs.about} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="section-title text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-12 text-center">
            About
          </h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                I build systems that think. Whether it's automating tedious workflows or architecting platforms that handle thousands of users, I focus on solutions that make a measurable impact.
              </p>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                My approach? Lead from the front, solve problems creatively, and never settle for "good enough" when exceptional is within reach. From steering teams through complex builds to integrating cutting-edge AI, I thrive where innovation meets execution.
              </p>
              <div className="education-card flex items-center gap-4 p-4 bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-cyan-400/30 rounded-lg backdrop-blur-sm">
                <GraduationCap className="text-cyan-400" size={32} />
                <div>
                  <p className="font-semibold text-white">UPES - Full Stack AI</p>
                  <p className="text-sm text-gray-400">2022 - Present</p>
                </div>
              </div>
            </div>
            <div className="competencies-card p-6 bg-gradient-to-br from-slate-900/80 to-blue-900/30 border border-cyan-400/30 rounded-xl backdrop-blur-sm">
              <h4 className="flex items-center gap-2 text-cyan-400 font-semibold text-xl mb-6">
                <Code size={20} />
                <span>Core Competencies</span>
              </h4>
              <ul className="space-y-4">
                {[
                  "Engineering scalable full-stack architectures",
                  "Deploying AI/ML models into production systems",
                  "Leading technical teams through complex projects",
                  "Optimizing workflows and reducing operational overhead"
                ].map((item, i) => ( 
                  <li key={i} className="flex items-start gap-2 text-gray-300">
                    <ChevronRight className="text-cyan-400 mt-1 shrink-0" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" ref={sectionRefs.skills} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
            <h3 className="section-title text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-12 text-center">
                Skills & Technologies
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center">
                {skills.map((skill, i) => (
                    <div key={i} className="strength-card p-6 glass rounded-xl hover:scale-105 transition-transform">
                        <div className="text-cyan-400 mb-3 flex justify-center">{skill.icon}</div>
                        <h4 className="font-semibold text-lg text-white">{skill.name}</h4>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" ref={sectionRefs.experience} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="section-title text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-12 text-center">
            Experience
          </h3>
          <div className="experience-card p-8 bg-slate-900/50 border border-cyan-400/20 rounded-xl hover:border-cyan-400/40 transition-all">
            <div className="flex flex-col md:flex-row justify-between mb-6">
              <div>
                <h4 className="text-2xl font-bold text-white mb-1">Software Engineering Intern</h4>
                <p><a href="https://xebia.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-medium text-lg hover:underline">Xebia</a></p>
              </div>
              <span className="text-gray-400 mt-2 md:mt-0">Jun 2025 - Jul 2025</span>
            </div>
            <p className="text-gray-300 mb-8 text-lg md:text-xl">
              Engineered a cross-platform expense tracker that transformed how users capture financial data—turning camera snapshots into structured expense records instantly.
            </p>
            <div className="space-y-4 mb-8">
              <h5 className="flex items-center gap-2 text-white font-semibold text-xl">
                <Sparkles className="text-cyan-400" size={20} />
                <span>Impact Delivered:</span>
              </h5>
              <ul className="space-y-3">
                {[
                  "Built secure Firebase backend managing scalable expense data with real-time sync",
                  "Integrated OCR achieving 95% accuracy, eliminating manual entry headaches",
                  "Slashed data entry time by 70% through intelligent automation"
                ].map((impact, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    <span>{impact}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {['React Native', 'Firebase', 'Google Cloud Vision', 'JavaScript', 'OCR'].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-cyan-400/10 text-cyan-400 text-xs font-medium rounded-full border border-cyan-400/20">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={sectionRefs.projects} className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
            <h3 className="section-title text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-12 text-center">
                Featured Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, i) => (
                    <div key={i} className="project-card flex flex-col p-6 glass rounded-xl hover:shadow-[0_20px_60px_rgba(0,245,255,0.06)] transition-all transform hover:-translate-y-2 hover:scale-[1.02]">
                        <h4 className="text-xl font-bold text-white mb-2">{project.title}</h4>
                        <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
                        {project.contributions && (
                          <ul className="text-gray-300 mb-4 list-disc pl-5 space-y-2">
                            {project.contributions.map((c, idx) => (
                              <li key={idx} className="text-gray-300">{c}</li>
                            ))}
                          </ul>
                        )}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map(tag => (
                                <span key={tag} className="tech-tag px-3 py-1 bg-cyan-400/10 text-cyan-400 text-xs font-medium rounded-full border border-cyan-400/20">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-slate-800">
                            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 focus-ring">
                                <Github size={16} />
                                <span>Source</span>
                            </a>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 focus-ring">
                                <ExternalLink size={16} />
                                <span>Live Demo</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={sectionRefs.contact} className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
            <h3 className="section-title text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-6">Get In Touch</h3>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">I'm currently open to new opportunities and collaborations. If you have a project in mind or just want to connect, feel free to reach out.</p>
            <a href="mailto:adarsh.workk09@gmail.com" className="btn btn-primary bg-gradient-to-r from-blue-600 to-cyan-600 px-10 py-4 rounded-lg font-bold text-lg flex items-center gap-2 hover:shadow-[0_10px_30px_rgba(34,211,238,0.5)] transition-all transform hover:scale-105 mx-auto w-fit">
                <Mail size={20} />
                <span>Say Hello</span>
            </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-gray-800 text-center">
        <p className="text-gray-500">© {new Date().getFullYear()} Adarsh Pratap Singh. Engineered with React.</p>
      </footer>
    </div>
  );
};

export default App;
