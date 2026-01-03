// Initialize Lucide icons
lucide.createIcons();

// Navigation scroll detection
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active section
    updateActiveSection();
    
    lastScrollTop = scrollTop;
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        mobileMenu.classList.remove('active');
    }
}

// Add click listeners to navigation links
document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const section = e.currentTarget.getAttribute('data-section');
        scrollToSection(section);
    });
});

// Update active section in navigation
function updateActiveSection() {
    const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
    
    sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        }
    });
}

// Mouse tracking for gradient effect
const mouseGradient = document.getElementById('mouseGradient');

document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    mouseGradient.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(59, 130, 246, 0.15), transparent 50%)`;
});

// Render Strengths
function renderStrengths() {
    const container = document.getElementById('strengthsGrid');
    container.innerHTML = strengthsData.map(strength => `
        <div class="strength-card">
            <i data-lucide="${strength.icon}" style="width: 2rem; height: 2rem;"></i>
            <h4>${strength.title}</h4>
            <p>${strength.description}</p>
        </div>
    `).join('');
    lucide.createIcons();
}

// Render Projects
function renderProjects() {
    const container = document.getElementById('projectsGrid');
    container.innerHTML = projectsData.map(project => `
        <div class="project-card">
            <div class="project-header">
                <div class="project-title-wrapper">
                    <div class="project-icon">
                        <i data-lucide="${project.icon}" style="width: 1.5rem; height: 1.5rem;"></i>
                    </div>
                    <h4 class="project-title">${project.title}</h4>
                </div>
                <span class="project-date">${project.period}</span>
            </div>
            <p class="project-description">${project.description}</p>
            <ul class="project-highlights">
                ${project.highlights.map(highlight => `
                    <li><div class="bullet"></div><span>${highlight}</span></li>
                `).join('')}
            </ul>
            <div class="tech-tags project-tech">
                ${project.tech.map(tech => `<span class="tech-tag project-tech-tag">${tech}</span>`).join('')}
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Render Skills
function renderSkills() {
    const container = document.getElementById('skillsGrid');
    container.innerHTML = Object.entries(skillsData).map(([category, skills]) => `
        <div class="skill-category">
            <h4 class="skill-title">
                <i data-lucide="zap" style="width: 1.25rem; height: 1.25rem;"></i>
                <span>${category.charAt(0).toUpperCase() + category.slice(1)}</span>
            </h4>
            <div class="skill-tags">
                ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Initialize all dynamic content
document.addEventListener('DOMContentLoaded', () => {
    renderStrengths();
    renderProjects();
    renderSkills();
    lucide.createIcons();
});