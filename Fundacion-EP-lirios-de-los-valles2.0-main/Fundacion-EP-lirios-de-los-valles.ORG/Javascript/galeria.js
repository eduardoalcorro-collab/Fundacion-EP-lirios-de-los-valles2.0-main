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
        
        // Gallery functionality
        function initGallery() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            const galleryItems = document.querySelectorAll('.gallery-item');
            const lightbox = document.getElementById('lightbox');
            const lightboxImage = document.getElementById('lightbox-image');
            const lightboxCaption = document.getElementById('lightbox-caption');
            const lightboxClose = document.getElementById('lightbox-close');
            const lightboxPrev = document.getElementById('lightbox-prev');
            const lightboxNext = document.getElementById('lightbox-next');
            
            let currentIndex = 0;
            let filteredItems = [];
            
            // Filter functionality
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Update active button
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    
                    const filter = button.getAttribute('data-filter');
                    
                    // Filter items
                    galleryItems.forEach(item => {
                        if (filter === 'all' || item.getAttribute('data-category') === filter) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
            
            // Lightbox functionality
            galleryItems.forEach((item, index) => {
                item.addEventListener('click', () => {
                    const img = item.querySelector('.gallery-image');
                    const title = item.querySelector('.gallery-item-title').textContent;
                    
                    lightboxImage.src = img.src;
                    lightboxImage.alt = img.alt;
                    lightboxCaption.textContent = title;
                    
                    lightbox.classList.add('active');
                    currentIndex = index;
                    updateFilteredItems();
                });
            });
            
            // Close lightbox
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
            });
            
            // Close lightbox when clicking outside image
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                }
            });
            
            // Navigation
            lightboxPrev.addEventListener('click', () => {
                navigateLightbox(-1);
            });
            
            lightboxNext.addEventListener('click', () => {
                navigateLightbox(1);
            });
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (!lightbox.classList.contains('active')) return;
                
                if (e.key === 'Escape') {
                    lightbox.classList.remove('active');
                } else if (e.key === 'ArrowLeft') {
                    navigateLightbox(-1);
                } else if (e.key === 'ArrowRight') {
                    navigateLightbox(1);
                }
            });
            
            function updateFilteredItems() {
                const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
                filteredItems = Array.from(galleryItems).filter(item => {
                    return activeFilter === 'all' || item.getAttribute('data-category') === activeFilter;
                });
                
                // Update current index based on filtered items
                const currentItemId = galleryItems[currentIndex].getAttribute('data-category');
                let tempIndex = 0;
                for (let i = 0; i < filteredItems.length; i++) {
                    if (filteredItems[i] === galleryItems[currentIndex]) {
                        tempIndex = i;
                        break;
                    }
                }
                currentIndex = tempIndex;
            }
            
            function navigateLightbox(direction) {
                updateFilteredItems();
                currentIndex = (currentIndex + direction + filteredItems.length) % filteredItems.length;
                
                const currentItem = filteredItems[currentIndex];
                const img = currentItem.querySelector('.gallery-image');
                const title = currentItem.querySelector('.gallery-item-title').textContent;
                
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;
                lightboxCaption.textContent = title;
            }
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
                    return '¡Hola! 👋 ¿Cómo puedo ayudarte hoy? Puedo informarte sobre nuestra galería, proyectos o responder cualquier pregunta que tengas.';
                } 
                else if (lowerMessage.includes('galería') || lowerMessage.includes('fotos') || lowerMessage.includes('imágenes')) {
                    return '¡Nuestra galería muestra los mejores momentos de nuestros proyectos! Puedes filtrar por Conservación, Educación, Comunidad o Naturaleza. ¿Te gustaría saber sobre alguna categoría en específico?';
                } 
                else if (lowerMessage.includes('donar') || lowerMessage.includes('donación') || lowerMessage.includes('aportar')) {
                    return '¡Gracias por tu interés en donar! 💚 Puedes hacer donaciones financieras, en especie, o participar como voluntario. Visita la sección "Cómo Donar" en nuestro sitio web para más información.';
                } 
                else if (lowerMessage.includes('contacto') || lowerMessage.includes('teléfono') || lowerMessage.includes('email')) {
                    return 'Puedes contactarnos por email a fundacionepliriodelosvalles@gmail.com, por teléfono al +573202682396, o a través de nuestro formulario de contacto. ¡También estamos en WhatsApp!';
                } 
                else if (lowerMessage.includes('gracias') || lowerMessage.includes('thank you')) {
                    return '¡De nada! 😊 Es un placer ayudarte. Si tienes más preguntas, no dudes en preguntar.';
                } 
                else if (lowerMessage.includes('adiós') || lowerMessage.includes('hasta luego') || lowerMessage.includes('chao')) {
                    return '¡Hasta pronto! 🌱 Recuerda que estoy aquí para ayudarte cuando lo necesites. ¡Que tengas un excelente día!';
                } 
                else {
                    return 'Gracias por tu mensaje. 😊 Puedo ayudarte con información sobre nuestra galería, proyectos, cómo donar, o responder preguntas específicas. ¿Podrías ser más específico con tu consulta?';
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