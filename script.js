/* ==========================================================================
   INTERACTIVE PORTFOLIO ENGINE (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* --- Theme Toggler & Persistent State --- */
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    const initialTheme = savedTheme || (systemPrefersLight ? 'light' : 'dark');
    htmlElement.setAttribute('data-theme', initialTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* --- Sticky Header / Navbar Scrolled State --- */
    const mainHeader = document.getElementById('mainHeader');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    /* --- Mobile Hamburger Menu Drawer --- */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    const closeMobileMenu = () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
    };

    hamburgerBtn.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    /* --- Active Navigation Highlight (Scrollspy) --- */
    const sections = document.querySelectorAll('section');

    const activeScrollSpy = () => {
        const scrollPosition = window.scrollY + 100; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', activeScrollSpy);

    /* --- Hero Subtitle Typing Effect --- */
    const typingTextElement = document.getElementById('typingText');
    const roles = ["Computer Science Graduate", "Python Developer", "IoT Enthusiast", "AI Learner"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Remove character
            typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deletion
        } else {
            // Add character
            typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Typing finished state
        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length; // Loop back
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    };

    // Begin typing loop
    if (typingTextElement) {
        setTimeout(typeEffect, 1000);
    }

    /* --- Stat Counters Animation --- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 1500; // Animation duration in ms
            const step = target / (duration / 16); // 60 FPS update
            let current = 0;

            const updateValue = () => {
                current += step;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateValue);
                } else {
                    stat.textContent = target;
                }
            };
            
            updateValue();
        });
    };

    // Intersection observer for counters
    const statsSection = document.getElementById('about');
    if (statsSection && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                }
            });
        }, { threshold: 0.2 });

        statsObserver.observe(statsSection);
    } else {
        // Fallback for older browsers
        setTimeout(animateCounters, 1000);
    }

    /* --- Skill Bar Animations --- */
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    // Reset widths to 0 originally to animate on scroll
    skillProgressBars.forEach(bar => {
        const targetWidth = bar.parentElement.previousElementSibling.querySelector('.skill-percentage').textContent;
        bar.style.transform = 'scaleX(0)';
        bar.setAttribute('data-width', targetWidth);
    });

    const animateSkills = () => {
        skillProgressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.transform = 'scaleX(1)';
        });
    };

    const skillsSection = document.getElementById('skills');
    if (skillsSection && 'IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        skillsObserver.observe(skillsSection);
    } else {
        setTimeout(animateSkills, 1500);
    }

    /* --- Journey Timeline Switcher (Education vs Experience) --- */
    const btnTimelineExperience = document.getElementById('btnTimelineExperience');
    const btnTimelineEducation = document.getElementById('btnTimelineEducation');
    const experienceTimeline = document.getElementById('experienceTimeline');
    const educationTimeline = document.getElementById('educationTimeline');

    if (btnTimelineExperience && btnTimelineEducation) {
        btnTimelineExperience.addEventListener('click', () => {
            btnTimelineExperience.classList.add('active');
            btnTimelineEducation.classList.remove('active');
            experienceTimeline.classList.add('active');
            educationTimeline.classList.remove('active');
        });

        btnTimelineEducation.addEventListener('click', () => {
            btnTimelineEducation.classList.add('active');
            btnTimelineExperience.classList.remove('active');
            educationTimeline.classList.add('active');
            experienceTimeline.classList.remove('active');
        });
    }

    /* --- Projects Filtration System --- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update button active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    // Add micro-animation fade
                    card.style.animation = 'fadeInUp 0.4s forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* --- Projects Detail Modal Database & Controller --- */
    const projectsData = {
        iot: {
            title: "Smart Vehicle Blackbox using IoT",
            timeline: "Jul 2025 - Apr 2026",
            tag: "IoT & Hardware",
            desc: "Designed and engineered an advanced IoT-based vehicle black box system leveraging the ESP32 microcontroller and real-time cloud analytics for smart transport safety.",
            bullets: [
                "Built an IoT vehicle black box using ESP32 with sensors (accelerometer, gyroscope) and a camera for real-time accident detection.",
                "Implemented GPS-based alerts with accurate timestamp mapping and pre-accident video clip capture.",
                "Implemented secure cloud-based data transmission via Wi-Fi for storing sensor telemetry, GPS coordinates, and short video clips on trigger, ensuring remote accessibility and integrity.",
                "Developed a cloud-connected responsive web app for dashboard monitoring, fleet tracking, and real-time emergency text notifications."
            ],
            tools: ["ESP32 Hardware", "C / Arduino Core", "Wi-Fi API Protocols", "GPS Module Integration", "Cloud DB Storage", "Responsive Dashboard"]
        },
        ai: {
            title: "Facial Recognition-Based Attendance System",
            timeline: "Jan 2025 - Mar 2025",
            tag: "AI & Machine Learning",
            desc: "Developed an automated, contactless biometric identification system leveraging machine learning algorithms to streamline organizational record keeping and optimize manual work processes.",
            bullets: [
                "Developed a facial recognition-based attendance system using Python and robust computer vision frameworks.",
                "Implemented automated attendance recording databases that reduce manual entry processes, minimize logs errors, and optimize workforce resources.",
                "Designed the system to efficiently capture, pre-process, identify, and securely store attendance status logs in real time."
            ],
            tools: ["Python Scripts", "Machine Learning Tools", "Computer Vision Libs", "MySQL Database", "Tkinter GUI / Web Interface"]
        },
        web: {
            title: "Hospital Management System",
            timeline: "Nov 2024 - Dec 2024",
            tag: "Web & Database App",
            desc: "Constructed a centralized web application structured to simplify clinic operations, doctor schedule organization, and doctor-patient interaction portals.",
            bullets: [
                "Designed and developed a complete hospital management system to streamline clinic workflows and medical administration.",
                "Implemented a patient appointment scheduling feature enabling visitors to book doctor consultations based on real-time availability calendar feeds.",
                "Structured and managed patient database operations, consultation tracking, and billing transactions securely using MySQL to ensure smooth system functionality."
            ],
            tools: ["HTML5 / CSS3 Layouts", "JavaScript Logic", "Python Web Backend", "MySQL Schema Design", "Responsive Layouts"]
        }
    };

    const projectModal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const openModalButtons = document.querySelectorAll('.open-modal-btn');

    const openModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        // Construct HTML content inside modal
        let bulletsHtml = data.bullets.map(bullet => `<li>${bullet}</li>`).join('');
        let toolsHtml = data.tools.map(tool => `<span class="modal-tool-badge">${tool}</span>`).join('');

        modalBody.innerHTML = `
            <span class="modal-project-tag">${data.tag}</span>
            <h2 class="modal-project-title">${data.title}</h2>
            <div class="modal-project-timeline">${data.timeline}</div>
            
            <h3 class="modal-section-title">Overview</h3>
            <p class="modal-project-desc">${data.desc}</p>
            
            <h3 class="modal-section-title">Key Contributions</h3>
            <ul class="modal-bullets-list">
                ${bulletsHtml}
            </ul>
            
            <h3 class="modal-section-title">Technologies Used</h3>
            <div class="modal-tools-list">
                ${toolsHtml}
            </div>
        `;

        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeModal = () => {
        projectModal.classList.remove('active');
        document.body.style.overflow = ''; // Resume scrolling
    };

    openModalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = btn.getAttribute('data-project');
            openModal(projectId);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    // Close modal on click outside content window
    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeModal();
            }
        });
    }

    // Keyboard ESC listener to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            closeModal();
        }
    });

    /* --- Form Validation & Submission Handling --- */
    const contactForm = document.getElementById('contactForm');
    const formSuccessOverlay = document.getElementById('formSuccessOverlay');
    const btnDismissSuccess = document.getElementById('btnDismissSuccess');

    const formFields = {
        name: {
            input: document.getElementById('formName'),
            error: document.getElementById('nameError'),
            validate: (val) => val.trim().length > 0
        },
        email: {
            input: document.getElementById('formEmail'),
            error: document.getElementById('emailError'),
            validate: (val) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(val.trim());
            }
        },
        message: {
            input: document.getElementById('formMessage'),
            error: document.getElementById('messageError'),
            validate: (val) => val.trim().length > 0
        }
    };

    // Setup input events to clear errors in real-time
    Object.keys(formFields).forEach(fieldKey => {
        const field = formFields[fieldKey];
        field.input.addEventListener('input', () => {
            if (field.validate(field.input.value)) {
                field.input.closest('.form-group').classList.remove('invalid');
            }
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;

            // Perform validation checks
            Object.keys(formFields).forEach(fieldKey => {
                const field = formFields[fieldKey];
                const isValid = field.validate(field.input.value);

                if (!isValid) {
                    field.input.closest('.form-group').classList.add('invalid');
                    isFormValid = false;
                } else {
                    field.input.closest('.form-group').classList.remove('invalid');
                }
            });

            if (isFormValid) {
                // Form is validated - simulate success callback
                formSuccessOverlay.classList.add('active');
                contactForm.reset();
            }
        });
    }

    if (btnDismissSuccess) {
        btnDismissSuccess.addEventListener('click', () => {
            formSuccessOverlay.classList.remove('active');
        });
    }

    /* --- Click to Copy Telemetry Utilities --- */
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy');
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Display feedback animation by swapping copy icon to check
                const icon = btn.querySelector('i');
                const originalIconName = icon.getAttribute('data-lucide');
                
                icon.setAttribute('data-lucide', 'check');
                btn.classList.add('success');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }

                // Reset back to copy icon after 2 seconds
                setTimeout(() => {
                    icon.setAttribute('data-lucide', originalIconName);
                    btn.classList.remove('success');
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    });

    /* --- Scroll Reveal Animations --- */
    // Add reveal class to elements dynamically
    const revealElements = document.querySelectorAll('.glass-panel, .section-header, .timeline-item, .project-card, .skill-category-card');
    revealElements.forEach(el => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
        }
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered delay for elements coming into view at the same time
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100); // 100ms stagger
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    /* --- Custom Cursor & 3D Tilt --- */
    const customCursor = document.getElementById('customCursor');
    const cursorGlow = document.getElementById('cursorGlow');
    
    if (customCursor && cursorGlow) {
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Move cursor
            customCursor.style.left = `${mouseX}px`;
            customCursor.style.top = `${mouseY}px`;
            cursorGlow.style.left = `${mouseX}px`;
            cursorGlow.style.top = `${mouseY}px`;
        });
        
        // Hover states for cursor
        const interactables = document.querySelectorAll('a, button, .btn, .glass-panel');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                customCursor.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                customCursor.classList.remove('hovering');
            });
        });
    }

    // 3D Tilt for cards
    const tiltCards = document.querySelectorAll('.glass-panel');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5; // max rotation 5deg
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
});
