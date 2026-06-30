// Initialize Lucide Icons
lucide.createIcons();

// Custom Cursor Trail & Ambient Blobs
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;
const lerpFactor = 0.12;

// Ambient Glow Blobs
const blob1 = document.getElementById('blob-1');
const blob2 = document.getElementById('blob-2');
const blob3 = document.getElementById('blob-3');

let blob1X = 0, blob1Y = 0;
let blob2X = 0, blob2Y = 0;
let blob3X = 0, blob3Y = 0;
let floatAngle = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Position dot instantly
    if (cursorDot) {
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }
});

function updateCursorAndBlobs() {
    // 1. Update Cursor Ring
    if (cursorRing) {
        ringX += (mouseX - ringX) * lerpFactor;
        ringY += (mouseY - ringY) * lerpFactor;
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    }
    
    // 2. Update Ambient Glow Blobs (Lazy Lerping + Auto-Drifting)
    floatAngle += 0.002;
    const driftX = Math.sin(floatAngle) * 40;
    const driftY = Math.cos(floatAngle * 0.8) * 40;
    
    blob1X += (mouseX - blob1X) * 0.01 + driftX * 0.05;
    blob1Y += (mouseY - blob1Y) * 0.01 + driftY * 0.05;
    
    blob2X += ((window.innerWidth - mouseX) - blob2X) * 0.008 + driftX * 0.04;
    blob2Y += ((window.innerHeight - mouseY) - blob2Y) * 0.008 + driftY * 0.04;
    
    blob3X += (mouseX - blob3X) * 0.005 + driftX * 0.08;
    blob3Y += (mouseY - blob3Y) * 0.005 + driftY * 0.08;
    
    if (blob1) blob1.style.transform = `translate3d(${blob1X * 0.1}px, ${blob1Y * 0.1}px, 0)`;
    if (blob2) blob2.style.transform = `translate3d(${blob2X * 0.08}px, ${blob2Y * 0.08}px, 0)`;
    if (blob3) blob3.style.transform = `translate3d(${blob3X * 0.05}px, ${blob3Y * 0.05}px, 0)`;
    
    requestAnimationFrame(updateCursorAndBlobs);
}
updateCursorAndBlobs();

// Cursor Hover effects
const updateHoverListeners = () => {
    const hoverables = document.querySelectorAll('a, button, .experience-card, .logo-monogram, .menu-toggle, .btn-card, .tech-icon-item, .filter-btn, .modal-close-btn, .back-to-top-btn, .modal-skill-pill, .skills-card, .skill-pill, .cert-item-row');
    hoverables.forEach(elem => {
        elem.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        elem.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
};
updateHoverListeners();

// Header scrolled styling
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const menuToggleBtn = document.getElementById('menu-toggle-btn');
const navigationMenu = document.getElementById('navigation-menu');

menuToggleBtn.addEventListener('click', () => {
    navigationMenu.classList.toggle('active');
    const icon = menuToggleBtn.querySelector('i, svg');
    if (icon) {
        if (navigationMenu.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
    }
    lucide.createIcons();
    updateHoverListeners();
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navigationMenu.classList.remove('active');
        const icon = menuToggleBtn.querySelector('i, svg');
        if (icon) {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });
});

// Premium Card Mouse Glow coordinates tracker
const glowCards = document.querySelectorAll('.skills-card, .experience-card, .cert-item-row, .social-card, .form-card');
glowCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Typewriter Effect
const typewriterTarget = document.getElementById('typewriter-target');
const roles = ["IT Apprentice", "SAP Enthusiast", "Frontend Developer", "IT Professional"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeRoles() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typewriterTarget.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deleting is faster
    } else {
        typewriterTarget.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1800; // Wait before starting delete
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Wait before typing next
    }
    
    setTimeout(typeRoles, typingSpeed);
}

// Start Typewriter
setTimeout(typeRoles, 1200);

// Hand-drawn loop SVG animation trigger
const loopWord = document.getElementById('loop-word');
setTimeout(() => {
    loopWord.classList.add('draw-loop');
}, 800);

// 3D Orbital Planets Animation
const orbitPlanets = document.querySelectorAll('.orbit-planet');
let orbitAngle = 0;

function animateOrbits() {
    orbitAngle += 0.003; // Orbit rotation speed
    
    orbitPlanets.forEach((planet, index) => {
        const rx = parseFloat(planet.getAttribute('data-rx'));
        const ry = parseFloat(planet.getAttribute('data-ry'));
        const speedMultiplier = parseFloat(planet.getAttribute('data-speed')) || 1;
        
        // Offset each planet so they don't group together
        const offsetAngle = orbitAngle * speedMultiplier + (index * (Math.PI * 0.5));
        
        // Calculate 2D position squeezed in Y to simulate 3D rotation
        const x = Math.cos(offsetAngle) * rx;
        const y = Math.sin(offsetAngle) * ry;
        
        // Calculate depth metrics (Z position: -1 is furthest back, 1 is closest front)
        const z = Math.sin(offsetAngle); 
        const scale = 0.75 + (z + 1) * 0.225; // Scale ranges from ~0.75 to ~1.2
        const opacity = 0.45 + (z + 1) * 0.275; // Opacity ranges from ~0.45 to ~1.0
        
        // Center the translation based on container center
        planet.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        planet.style.opacity = opacity;
        
        // If planet is on the front side (z > 0), place it in front of the center sphere
        planet.style.zIndex = z > 0 ? 20 : 5;
    });
    
    requestAnimationFrame(animateOrbits);
}
animateOrbits();

// GSAP Scroll Triggers
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance
    const heroTimeline = gsap.timeline();
    
    heroTimeline.from("#avatar-container", {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from("#info-container", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.6");

    // Skills card grid staggered entrance
    gsap.from(".skills-card", {
        scrollTrigger: {
            trigger: "#skills",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
            gsap.set(".skills-card", { clearProps: "transform,opacity" });
            document.querySelectorAll(".skills-card").forEach(el => el.classList.add('ready'));
        }
    });

    // Internship cards entrance
    gsap.from("#internships .experience-card", {
        scrollTrigger: {
            trigger: "#internships",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
            gsap.set("#internships .experience-card", { clearProps: "transform,opacity" });
            document.querySelectorAll("#internships .experience-card").forEach(el => el.classList.add('ready'));
        }
    });

    // Experience grid staggered entrance
    gsap.from("#experience .experience-card", {
        scrollTrigger: {
            trigger: "#experience",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
            gsap.set("#experience .experience-card", { clearProps: "transform,opacity" });
            document.querySelectorAll("#experience .experience-card").forEach(el => el.classList.add('ready'));
        }
    });

    // Education grid staggered entrance
    gsap.from("#education .experience-card", {
        scrollTrigger: {
            trigger: "#education",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
            gsap.set("#education .experience-card", { clearProps: "transform,opacity" });
            document.querySelectorAll("#education .experience-card").forEach(el => el.classList.add('ready'));
        }
    });

    // Certifications rows staggered entrance
    gsap.from(".cert-item-row", {
        scrollTrigger: {
            trigger: "#certifications",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
            gsap.set(".cert-item-row", { clearProps: "transform,opacity" });
            document.querySelectorAll(".cert-item-row").forEach(el => el.classList.add('ready'));
        }
    });

    // Statement text fade-in
    gsap.from("#statement-trigger", {
        scrollTrigger: {
            trigger: "#statement-trigger",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    // Orbit elements fade-in
    gsap.from("#orbit-trigger", {
        scrollTrigger: {
            trigger: "#orbit-trigger",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    // Projects stagger entrance
    gsap.from(".project-item", {
        scrollTrigger: {
            trigger: "#projects",
            start: "top 70%",
            toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out"
    });

    // Contact section entrance reveal
    const contactTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });

    contactTimeline.from("#contact-info-panel", {
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    })
    .from("#contact-form-panel", {
        x: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.6")
    .from(".social-card", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
            gsap.set("#contact-info-panel, #contact-form-panel, .social-card", { clearProps: "all" });
        }
    }, "-=0.4");

    // Force ScrollTrigger to refresh and recalculate all triggers (crucial for anchor hash page loads)
    ScrollTrigger.refresh();
});

// Detailed Experience Information
const experienceDetails = {
    dairy: {
        badge: "IT Support Apprentice",
        title: "Baroda Dairy",
        subtitle: "Sept 2023 - Sept 2024 • 1 yr 1 mo",
        tasks: [
            "Responded to internal customer and staff queries related to SAP system issues via in-person and written communication in a timely and accurate manner.",
            "Identified user needs, guided staff on how to use specific SAP features, and shared effective workarounds with team members.",
            "Analyzed and reported system malfunctions by testing different scenarios, impersonating user roles, and logging issues systematically.",
            "Updated internal databases with accurate information about technical issues, resolutions, and useful process discussions.",
            "Monitored operational complaints and followed up to ensure technical issues were fully resolved before closing tickets.",
            "Prepared and shared daily work reports with project leads and team supervisors, maintaining full transparency.",
            "Processed invoices, documentation, and administrative coordination with 100% accuracy across multiple SAP modules.",
            "Maintained master data integrity for large-scale dairy distribution operations including product, vendor, and customer records."
        ],
        skills: ["SAP Systems", "Database Operations", "Log Management", "Hardware Diagnostics", "IT Helpdesk", "Problem Solving"]
    },
    gp: {
        badge: "IT Diploma Student",
        title: "GP Kheda",
        subtitle: "Completed April 2024",
        tasks: [
            "Pursued extensive academic training in information systems, computer networks, and system architecture.",
            "Studied core concepts of database management systems (SQL/NoSQL) and data schema design.",
            "Completed practical projects in HTML/CSS/JavaScript and Python scripting.",
            "Troubleshot laboratory local area networks and configured routers/switches during network lab courses."
        ],
        skills: ["Computer Networks", "Database Management", "SQL", "Python", "Data Structures", "System Design"]
    },
    copa: {
        badge: "IT Operator Course",
        title: "ITI Tarsali",
        subtitle: "July 2022 - July 2023",
        tasks: [
            "Acquired COPA (Computer Operator & Programming Assistant) training, finishing with top marks.",
            "Managed operating systems (Windows and Linux installations, dual booting, user permissions).",
            "Configured local database systems (MS Access, MySQL) and wrote fundamental SQL queries.",
            "Practiced scripting logic, web authoring basics, and cybersecurity safety principles."
        ],
        skills: ["OS Installation", "Linux & Windows", "Scripting", "Database Basics", "Computer Operations", "Cybersecurity Basics"]
    },
    creator: {
        badge: "Freelance Designer",
        title: "Content Creator & Analytics Assistant",
        subtitle: "6 Months • Remote",
        tasks: [
            "Designed graphics, banners, and social media posts using Canva, ensuring visual consistency across all digital platforms.",
            "Created content for digital and print formats, including high-impact social media posts and promotional materials.",
            "Tracked and reported analytics performance to improve audience content reach, showing high data accuracy.",
            "Managed multiple content projects simultaneously under tight deadlines with high efficiency."
        ],
        skills: ["Graphic Design", "Canva", "Social Media Marketing", "Content Analytics", "Project Coordination", "Visual Communication"]
    },
    certs: {
        badge: "Professional Credentials",
        title: "Google Cloud & AWS Certifications",
        subtitle: "Verified Credentials • 2024",
        tasks: [
            "AWS Academy Graduate: AWS Academy Data Center Technician - Completed Amazon Web Services academy courses covering infrastructure and cloud essentials (2024).",
            "Prompt Design in Vertex AI - Google Cloud Skills Boost badge covering prompt engineering, model tuning, and parameters.",
            "Generative AI with Vertex AI Gemini API - Google Cloud Skills Boost badge covering API development and generative pipelines.",
            "ML Models with BigQuery ML & Multimodal RAG - Google Cloud Skills Boost badges for data engineering and RAG automation."
        ],
        skills: ["Google Cloud Vertex AI", "AWS Cloud Infrastructure", "Generative AI", "Prompt Engineering", "RAG Systems", "BigQuery Machine Learning"]
    },
    interests: {
        badge: "Continuous Learning Focus",
        title: "Interests & Focus",
        subtitle: "AI Workflows & SAP ERP Architectures",
        tasks: [
            "Developing projects integrating Google Cloud Vertex AI and Gemini generative models for system automation.",
            "Writing custom automation scripts in Python to process, clean, and analyze system logs.",
            "Learning advanced SAP system module configurations, databases structures, and ERP lifecycle operations.",
            "Building clean, responsive frontend web user interfaces with modern typography, GSAP animations, and glassmorphism."
        ],
        skills: ["GenAI APIs (Gemini)", "Python Automation", "Advanced SAP ERP Concepts", "Frontend UI Design", "GSAP Animations", "System Integrations"]
    },
    internship_gtu: {
        badge: "Summer Intern",
        title: "Gujarat Technological University (GTU)",
        subtitle: "2026 • 1 Month (Gujarat, India)",
        tasks: [
            "Completed GTU's Summer Benefit Training Program (SBTP) 2026 under the curriculum 'From User to Builder: AI, Data Science & Agentic Systems'.",
            "Trained in Artificial Intelligence Fundamentals — gaining a solid grasp of AI concepts, neural network models, and real-world implementations.",
            "Explored Agentic AI Systems — building intelligent software agents that plan, reason, and execute autonomous workflows.",
            "Earned credentials in AI Fundamentals as part of the structured program curriculum.",
            "Applied hands-on learning in Generative AI, data science pipeline configurations, and agent-based problem solving."
        ],
        skills: ["Generative AI", "AI Agents", "Agentic Systems", "Data Science Workflows", "Problem Solving", "AI Fundamentals"]
    }
};

// Experience Details Modal Interactive Logic
const modal = document.getElementById('details-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalBadge = document.getElementById('modal-badge-tag');
const modalTitle = document.getElementById('modal-title-text');
const modalSubtitle = document.getElementById('modal-subtitle-text');
const modalTasksList = document.getElementById('modal-tasks-list');
const modalSkillsPills = document.getElementById('modal-skills-pills');

function openExperienceModal(expKey) {
    const details = experienceDetails[expKey];
    if (!details) return;

    // Set details text
    modalBadge.textContent = details.badge;
    modalTitle.textContent = details.title;
    modalSubtitle.textContent = details.subtitle;

    // Clear and build tasks list
    modalTasksList.innerHTML = '';
    details.tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task;
        modalTasksList.appendChild(li);
    });

    // Clear and build skills pills
    modalSkillsPills.innerHTML = '';
    details.skills.forEach(skill => {
        const span = document.createElement('span');
        span.className = 'modal-skill-pill';
        span.textContent = skill;
        modalSkillsPills.appendChild(span);
    });

    // Open Modal
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop body scrolling
    
    // Add hover listeners to new pills
    updateHoverListeners();
}

function closeExperienceModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore body scrolling
}

// Add event listeners to Details buttons
document.querySelectorAll('.btn-card[data-exp]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const expKey = btn.getAttribute('data-exp');
        openExperienceModal(expKey);
    });
});

// Close modal event listeners
if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeExperienceModal);
}
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeExperienceModal();
        }
    });
}
// ESC key close
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        closeExperienceModal();
    }
});

// Project Category Filter Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Toggle active button class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (filterValue === 'all' || itemCategory === filterValue) {
                // Remove hidden, apply GSAP fade-in transition
                item.classList.remove('hidden');
                gsap.to(item, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.5,
                    clearProps: "all",
                    ease: "power2.out"
                });
            } else {
                // Apply GSAP fade-out, then add hidden class
                gsap.to(item, {
                    scale: 0.92,
                    opacity: 0,
                    duration: 0.4,
                    ease: "power2.out",
                    onComplete: () => {
                        item.classList.add('hidden');
                    }
                });
            }
        });
        
        // Refresh ScrollTrigger to update heights and triggers
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);
    });
});

// Back to Top and Scroll Progress
const backToTopBtn = document.getElementById('back-to-top');
const progressBar = backToTopBtn ? backToTopBtn.querySelector('.progress-bar') : null;
const progressCircleLength = 113.097; // 2 * PI * 18

if (backToTopBtn && progressBar) {
    window.addEventListener('scroll', () => {
        // 1. Update progress bar dashoffset
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const currentScrollPosition = window.scrollY;
        
        if (totalScrollHeight > 0) {
            const scrollPercent = currentScrollPosition / totalScrollHeight;
            const offset = progressCircleLength - (scrollPercent * progressCircleLength);
            progressBar.style.strokeDashoffset = offset;
        }
        
        // 2. Toggle button visibility
        if (currentScrollPosition > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

