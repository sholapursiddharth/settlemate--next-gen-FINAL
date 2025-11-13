 
        // Mobile menu toggle
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            document.getElementById('navLinks').classList.toggle('active');
        });
        
        // Dropdown menu for mobile
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('click', function(e) {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.nav-container') && window.innerWidth <= 992) {
                document.getElementById('navLinks').classList.remove('active');
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
        });

        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu after clicking
                    if (window.innerWidth <= 992) {
                        document.getElementById('navLinks').classList.remove('active');
                    }
                }
            });
        });

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate cards
                    if (entry.target.classList.contains('card')) {
                        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    }
                    // Animate feature items
                    if (entry.target.classList.contains('feature-item')) {
                        entry.target.style.animation = 'scaleIn 0.6s ease-out forwards';
                    }
                    // Animate timeline items
                    if (entry.target.classList.contains('timeline-item')) {
                        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    }
                    // Animate path steps
                    if (entry.target.classList.contains('path-step')) {
                        entry.target.style.animation = 'slideInLeft 0.6s ease-out forwards';
                    }
                    // Animate stat items
                    if (entry.target.classList.contains('stat-item')) {
                        entry.target.style.animation = 'scaleIn 0.6s ease-out forwards';
                    }
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        document.querySelectorAll('.card, .feature-item, .timeline-item, .path-step, .stat-item').forEach(el => {
            observer.observe(el);
        });

        // Counter animation for numbers (if you add stats)
        function animateCounter(element, target, duration = 2000) {
            let current = 0;
            const increment = target / (duration / 16);
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        }

        // Add page load animation complete
        window.addEventListener('load', function() {
            console.log('Page loaded with animations');
        });
    