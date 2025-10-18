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
            
            // Animation on scroll
            animateOnScroll();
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
        
        // Animation on scroll function
        function animateOnScroll() {
            const elements = document.querySelectorAll('.animate-on-scroll');
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                if (elementPosition < screenPosition) {
                    element.classList.add('visible');
                }
            });
        }
        
        // Initialize animations on load
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize all elements with animate-on-scroll class
            document.querySelectorAll('.team-member, .activity-card, .value-card, .history-text, .history-image').forEach(el => {
                el.classList.add('animate-on-scroll');
            });
            
            // Run initial animation check
            animateOnScroll();
        });
        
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
                    return '¡Hola! 👋 ¿Cómo puedo ayudarte hoy? Puedo informarte sobre quiénes somos, nuestro equipo, o responder cualquier pregunta que tengas.';
                } 
                else if (lowerMessage.includes('quienes somos') || lowerMessage.includes('equipo') || lowerMessage.includes('historia')) {
                    return '¡Gracias por tu interés en conocer más sobre nosotros! Somos la Fundación EP Lirio de los Valles, un equipo apasionado por la conservación y educación ambiental. ¿Te gustaría saber más sobre algún miembro de nuestro equipo o nuestras actividades?';
                }
                else if (lowerMessage.includes('actividades') || lowerMessage.includes('proyectos') || lowerMessage.includes('trabajo')) {
                    return 'Realizamos diversas actividades como educación ambiental, reforestación, limpieza de ríos y huertos comunitarios. ¡Todas nuestras actividades están enfocadas en la conservación del medio ambiente y el desarrollo comunitario!';
                }
                else if (lowerMessage.includes('gracias') || lowerMessage.includes('thank you')) {
                    return '¡De nada! 😊 Es un placer ayudarte. Si tienes más preguntas, no dudes en preguntar.';
                } 
                else if (lowerMessage.includes('adiós') || lowerMessage.includes('hasta luego') || lowerMessage.includes('chao')) {
                    return '¡Hasta pronto! 🌱 Recuerda que estoy aquí para ayudarte cuando lo necesites. ¡Que tengas un excelente día!';
                } 
                else {
                    return 'Gracias por tu mensaje. 😊 Puedo ayudarte con información sobre quiénes somos, nuestro equipo, actividades o cualquier otra pregunta específica. ¿Podrías ser más específico con tu consulta?';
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
        
        // Initialize chatbot
        document.addEventListener('DOMContentLoaded', function() {
            initChatbot();
        });