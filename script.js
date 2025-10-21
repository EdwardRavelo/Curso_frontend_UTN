
        // 1. HEADER SCROLL EFFECT
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // 2. MOBILE MENU TOGGLE
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.getElementById('nav');
        
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });

        // 3. SMOOTH SCROLL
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

        // 4. SCROLL INDICATOR
        const scrollIndicator = document.getElementById('scrollIndicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                window.scrollTo({
                    top: window.innerHeight,
                    behavior: 'smooth'
                });
            });
        }

        // 5. ANIMACIÓN DE APARICIÓN AL HACER SCROLL
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.step, .feature, .testimonial-text').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

        // 6. PLAY BUTTON (VIDEO SECTION)
        const playBtn = document.getElementById('playBtn');
        if (playBtn) {
            playBtn.addEventListener('click', () => {
                alert('¡Aquí se reproduciría un video promocional de Naturalis!');
                // Aquí podrías abrir un modal con un video de YouTube o similar
            });
        }

        // 7. CONTADOR ANIMADO PARA ESTADÍSTICAS
        function animateCounter(element, target, duration = 2000) {
            let start = 0;
            const increment = target / (duration / 16);
            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(start);
                }
            }, 16);
        }

        // 8. EFECTO PARALLAX EN EL VIDEO
        window.addEventListener('scroll', () => {
            const video = document.querySelector('.video-home');
            if (video) {
                const scrolled = window.pageYOffset;
                video.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.5}px))`;
            }
        });

        // 9. CAMBIO DE COLOR DEL HEADER AL PASAR POR SECCIONES
        const sections = document.querySelectorAll('section');
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // 10. LAZY LOADING PARA IMÁGENES
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // 11. BOTÓN HERO - SCROLL SUAVE A PRODUCTOS
        const heroBtn = document.getElementById('heroBtn');
        if (heroBtn) {
            heroBtn.addEventListener('click', () => {
                document.querySelector('.how-it-works').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }

        // 12. EFECTO TYPING EN EL TÍTULO (OPCIONAL)
        function typeWriter(element, text, speed = 100) {
            let i = 0;
            element.textContent = '';
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        // 13. TOOLTIP PERSONALIZADO
        const createTooltip = (text) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = text;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0,0,0,0.8);
                color: white;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 0.9rem;
                pointer-events: none;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s;
            `;
            return tooltip;
        };

        // 14. SISTEMA DE NOTIFICACIONES
        function showNotification(message, type = 'success') {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${type === 'success' ? '#4CAF50' : '#F27830'};
                color: white;
                padding: 1rem 2rem;
                border-radius: 10px;
                box-shadow: 0 5px 20px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: slideIn 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }

        // Agregar estilos para animaciones de notificaciones
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
            nav a.active {
                color: #FFD311 !important;
            }
            nav a.active::after {
                width: 100% !important;
            }
        `;
        document.head.appendChild(style);

        // 15. EJEMPLO DE USO DE NOTIFICACIÓN AL HACER CLIC EN BOTONES
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (!btn.id || btn.id !== 'heroBtn') {
                    e.preventDefault();
                    showNotification('¡Función próximamente disponible! 🍹', 'success');
                }
            });
        });

        // 16. CARRITO DE COMPRAS SIMULADO
        let cart = [];
        function addToCart(product) {
            cart.push(product);
            updateCartCount();
            showNotification(`${product.name} agregado al carrito`, 'success');
        }

        function updateCartCount() {
            const cartIcon = document.querySelector('.cart-count');
            if (cartIcon) {
                cartIcon.textContent = cart.length;
            }
        }

        // 17. DETECCIÓN DE DISPOSITIVO MÓVIL
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        if (isMobile) {
            document.body.classList.add('mobile-device');
        }

        // 18. PREVENIR ZOOM EN DOBLE TAP EN MÓVILES
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);

        // 19. LOADING SCREEN (opcional)
        window.addEventListener('load', () => {
            const loader = document.querySelector('.loader');
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 300);
            }
        });

        // 20. MODO OSCURO TOGGLE (opcional)
        function toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        }

        // Cargar preferencia de modo oscuro
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
        }

        console.log('🍹 Naturalis JavaScript loaded successfully!');
