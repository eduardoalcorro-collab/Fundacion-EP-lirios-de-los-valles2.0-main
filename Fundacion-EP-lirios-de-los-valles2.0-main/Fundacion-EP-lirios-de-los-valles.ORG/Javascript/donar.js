 // Wait for DOM to load
        document.addEventListener('DOMContentLoaded', function() {
            // Hide loading animation
            setTimeout(() => {
                document.querySelector('.loading').classList.add('hidden');
            }, 1500);
            
            // Initialize gallery functionality
            initGallery();
            
            // Initialize chatbot
            initChatbot();
        });

        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const navbar = document.getElementById('navbar');
        mobileMenuBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
            if (navbar.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
                document.body.style.overflow = 'hidden';
            } else {
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = 'auto';
            }
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                document.body.style.overflow = 'auto';
            });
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
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            const scrollTop = window.scrollY;
            if (scrollTop > 50) {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }

             // Update progress bar
            const winHeight = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;
            const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
            document.getElementById('progress-bar').style.width = scrollPercent + '%';
            
            
            // Show/hide scroll to top button
            const scrollButton = document.getElementById('scroll-to-top');
            if (scrollTop > 500) {
                scrollButton.classList.add('visible');
            } else {
                scrollButton.classList.remove('visible');
            }
        });
        
        // Scroll to top functionality
        document.getElementById('scroll-to-top').addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Theme switching
        function setTheme(theme) {
            document.body.className = '';
            if (theme !== 'light') {
                document.body.classList.add(`theme-${theme}`);
            }
            // Update active button
            document.querySelectorAll('.theme-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            const activeBtn = theme === 'light' 
                ? document.querySelector('.theme-btn-light') 
                : document.querySelector(`.theme-btn-${theme}`);
            if (activeBtn) {
                activeBtn.classList.add('active');
            }
            // Store theme preference
            try {
                localStorage.setItem('theme', theme);
            } catch(e) {
                console.log('LocalStorage no disponible');
            }
        }
        
        // Load saved theme
        try {
            const savedTheme = localStorage.getItem('theme') || 'light';
            setTheme(savedTheme);
        } catch(e) {
            setTheme('light');
        }
        
        // Create particles for carousel
        function createParticles(containerId) {
            const particlesContainer = document.getElementById(containerId);
            const particleCount = 20;
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                // Random properties
                const size = Math.random() * 10 + 3;
                const posX = Math.random() * 100;
                const posY = Math.random() * 100;
                const delay = Math.random() * 10;
                const duration = Math.random() * 10 + 10;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}%`;
                particle.style.top = `${posY}%`;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                particlesContainer.appendChild(particle);
            }
        }
        
        // Carousel functionality
        function initCarousel() {
            const carouselInner = document.getElementById('carousel-inner');
            const indicators = document.querySelectorAll('.indicator');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            let currentSlide = 0;
            const totalSlides = document.querySelectorAll('.carousel-item').length;
            
            function updateCarousel() {
                carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;
                
                // Update indicators
                indicators.forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === currentSlide);
                });
            }
            
            // Next slide
            function nextSlide() {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateCarousel();
            }
            
            // Previous slide
            function prevSlide() {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                updateCarousel();
            }
            
            // Event listeners
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
            
            indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', () => {
                    currentSlide = index;
                    updateCarousel();
                });
            });
            
            // Auto slide every 5 seconds
            setInterval(nextSlide, 5000);
        }
        
        // Copy to clipboard
        function copyToClipboard(elementId) {
            const text = document.getElementById(elementId).textContent;
            navigator.clipboard.writeText(text).then(() => {
                showNotification('¡Copiado al portapapeles!', 'success');
            }).catch(err => {
                showNotification('Error al copiar: ' + err, 'error');
            });
        }
        
        // Show PayPal modal
        function showPayPalModal() {
            showNotification('Redirigiendo a PayPal...', 'success');
            setTimeout(() => {
                // Aquí normalmente se redirigiría a PayPal
                showNotification('Gracias por tu donación a través de PayPal!', 'success');
            }, 2000);
        }
        
        // Notification system
        function showNotification(message, type = 'info') {
            // Remove existing notification if any
            const existingNotification = document.querySelector('.notification');
            if (existingNotification) {
                existingNotification.remove();
            }
            
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.innerHTML = `
                <div class="notification-content">
                    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
                notification.style.opacity = '1';
            }, 100);
            
            // Remove after 4 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100px)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }, 4000);
        }
        
        // Chatbot functionality
        function initChatbot() {
            const chatbotToggle = document.getElementById('chatbot-toggle');
            const chatbotWindow = document.getElementById('chatbot-window');
            const chatbotClose = document.getElementById('chatbot-close');
            const chatbotInput = document.getElementById('chatbot-input');
            const chatbotSend = document.getElementById('chatbot-send');
            const chatbotMessages = document.getElementById('chatbot-messages');
            
            // Toggle chatbot window
            chatbotToggle.addEventListener('click', () => {
                chatbotWindow.classList.toggle('active');
            });
            
            // Close chatbot window
            chatbotClose.addEventListener('click', () => {
                chatbotWindow.classList.remove('active');
            });
            
            // Send message
            function sendMessage() {
                const message = chatbotInput.value.trim();
                if (message === '') return;
                
                // Add user message
                addMessage(message, 'user');
                chatbotInput.value = '';
                
                // Simulate bot response
                setTimeout(() => {
                    const botResponse = getBotResponse(message);
                    addMessage(botResponse, 'bot');
                }, 1000);
            }
            
            // Add message to chat
            function addMessage(text, sender) {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('message');
                messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
                messageDiv.textContent = text;
                chatbotMessages.appendChild(messageDiv);
                
                // Scroll to bottom
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            }
            
            // Get bot response based on user message
            function getBotResponse(message) {
                const lowerMessage = message.toLowerCase();
                
                if (lowerMessage.includes('hola') || lowerMessage.includes('buenos días') || lowerMessage.includes('buenas tardes')) {
                    return '¡Hola! 👋 ¿Cómo puedo ayudarte hoy? Puedo informarte sobre nuestros métodos de pago, cómo donar, o responder cualquier pregunta que tengas.';
                } 
                else if (lowerMessage.includes('donar') || lowerMessage.includes('donación') || lowerMessage.includes('aportar') || lowerMessage.includes('pago')) {
                    return '¡Gracias por tu interés en donar! 💚 Aceptamos Bancolombia, Nequi y PayPal. ¿Te gustaría saber más sobre alguno de estos métodos?';
                } 
                else if (lowerMessage.includes('bancolombia') || lowerMessage.includes('banco')) {
                    return 'Para donar por Bancolombia, realiza una transferencia o consignación a nuestra cuenta corriente: 123-456789-01 a nombre de Fundación EP Lirio de los Valles. ¡Luego envíanos el comprobante por WhatsApp!';
                }
                else if (lowerMessage.includes('nequi')) {
                    return 'Para donar por Nequi, envía el dinero a nuestro número +57 320 2682396 a nombre de Fundación EP Lirio de los Valles. Es rápido, seguro y sin comisiones.';
                }
                else if (lowerMessage.includes('paypal')) {
                    return 'Para donar por PayPal, haz clic en el botón "Donar con PayPal" en nuestra página. Aceptamos donaciones internacionales y es muy seguro. ¡Gracias por tu apoyo!';
                }
                else if (lowerMessage.includes('gracias') || lowerMessage.includes('thank you')) {
                    return '¡De nada! 😊 Es un placer ayudarte. Si tienes más preguntas, no dudes en preguntar.';
                } 
                else if (lowerMessage.includes('adiós') || lowerMessage.includes('hasta luego') || lowerMessage.includes('chao')) {
                    return '¡Hasta pronto! 🌱 Recuerda que estoy aquí para ayudarte cuando lo necesites. ¡Que tengas un excelente día!';
                } 
                else {
                    return 'Gracias por tu mensaje. 😊 Puedo ayudarte con información sobre nuestros métodos de pago (Bancolombia, Nequi, PayPal), cómo donar, o responder preguntas específicas. ¿Podrías ser más específico con tu consulta?';
                }
            }
            
            // Event listeners
            chatbotSend.addEventListener('click', sendMessage);
            chatbotInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });
        }
        
        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            initCarousel();
            initChatbot();
            
            // Create particles for each carousel item
            createParticles('particles-1');
            createParticles('particles-2');
            createParticles('particles-3');
        });