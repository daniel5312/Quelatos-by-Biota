// Initialize AOS
        AOS.init({
            duration: 1000,
            once: true
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const nav = document.querySelector('nav');
        
        menuToggle.addEventListener('click', function() {
            // Add mobile menu functionality here if needed
            console.log('Mobile menu clicked');
        });

        // Form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            // Add form submission logic here
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            this.reset();
        });

        // Newsletter subscription
        document.querySelector('footer form').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                alert('¡Suscripción exitosa! Gracias por unirte a nuestra comunidad.');
                this.reset();
            }
        });

        // Parallax effect for hero section
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('#inicio');
            const speed = scrolled * 0.5;
            
            if (parallax) {
                parallax.style.transform = `translateY(${speed}px)`;
            }
        });

        // Counter animation for impact section
        function animateCounters() {
            const counters = document.querySelectorAll('#impacto .text-4xl');
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        const text = counter.textContent;
                        const isPercentage = text.includes('%');
                        const isNegative = text.includes('-');
                        const number = parseInt(text.replace(/[^\d]/g, ''));
                        
                        let current = 0;
                        const increment = number / 50;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= number) {
                                current = number;
                                clearInterval(timer);
                            }
                            const prefix = isNegative ? '-' : '+';
                            const suffix = isPercentage ? '%' : '';
                            counter.textContent = `${isNegative ? '-' : '+'}${Math.floor(current)}${suffix}`;
                        }, 40);
                        
                        observer.unobserve(counter);
                    }
                });
            });
            
            counters.forEach(counter => observer.observe(counter));
        }

        // Initialize counter animation
        animateCounters();

        // Dynamic navbar background on scroll
        window.addEventListener('scroll', function() {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.classList.add('bg-gray-900/95');
            } else {
                nav.classList.remove('bg-gray-900/95');
            }
        });