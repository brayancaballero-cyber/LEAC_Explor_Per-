// LEAC Perú Travel - Main JavaScript File

// Variables globales
let userData = null;
let destinations = [];
let currentBooking = {};

// Animación de fondo con P5.js
let particles = [];

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight);
    canvas.parent('p5-canvas');
    
    // Inicializar partículas
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: random(width),
            y: random(height),
            vx: random(-0.5, 0.5),
            vy: random(-0.5, 0.5),
            size: random(2, 6),
            opacity: random(0.1, 0.3)
        });
    }
}

function draw() {
    clear();
    
    // Dibujar partículas
    for (let particle of particles) {
        fill(198, 93, 0, particle.opacity * 255);
        noStroke();
        ellipse(particle.x, particle.y, particle.size);
        
        // Actualizar posición
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Rebotar en los bordes
        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

// Contenido del DOM cargado
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeSliders();
    initializeModals();
    initializeUserSystem();
    initializeBookingSystem();
    initializeScrollEffects();
});

// Inicializar animaciones
// Inicializar animaciones
function initializeAnimations() {
    // Animaciones de la sección Hero
    anime.timeline({
        easing: 'easeOutExpo',
        duration: 1000
    })
    .add({
        targets: '#heroTitle',
        opacity: [0, 1],
        translateY: [50, 0],
        delay: 500
    })
    .add({
        targets: '#heroSubtitle',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 200
    }, '-=800')
    .add({
        targets: '#heroButtons',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: 300
    }, '-=600');

    // Animaciones al pasar el mouse sobre las tarjetas
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Inicializar sliders
function initializeSliders() {
    // Slider de testimonios
    if (document.getElementById('testimonials-slider')) {
        new Splide('#testimonials-slider', {
            type: 'loop',
            perPage: 2,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 5000,
            breakpoints: {
                768: {
                    perPage: 1
                }
            }
        }).mount();
    }

    // Slider de destinos (si existe)
    if (document.getElementById('destinations-slider')) {
        new Splide('#destinations-slider', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            breakpoints: {
                768: {
                    perPage: 1
                },
                1024: {
                    perPage: 2
                }
            }
        }).mount();
    }
}

// Inicializar modales
function initializeModals() {
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');
    const googleLogin = document.getElementById('googleLogin');

    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', () => {
            loginModal.classList.remove('hidden');
            anime({
                targets: loginModal.querySelector('.bg-white'),
                scale: [0.8, 1],
                opacity: [0, 1],
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    }

    if (closeModal && loginModal) {
        closeModal.addEventListener('click', () => {
            anime({
                targets: loginModal.querySelector('.bg-white'),
                scale: [1, 0.8],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeOutQuad',
                complete: () => {
                    loginModal.classList.add('hidden');
                }
            });
        });
    }

    if (googleLogin) {
        googleLogin.addEventListener('click', () => {
            simulateGoogleLogin();
        });
    }

    // Cerrar modal al hacer clic en el fondo
    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                closeModal.click();
            }
        });
    }
}

// Inicializar sistema de usuario
function initializeUserSystem() {
    // Comprobar si el usuario ha iniciado sesión
    const savedUser = localStorage.getItem('leacUser');
    if (savedUser) {
        userData = JSON.parse(savedUser);
        updateUserInterface();
    }
}

// Simular inicio de sesión con Google
function simulateGoogleLogin() {
    // Simular proceso de login
    const mockUser = {
        id: '12345',
        name: 'Diego Valderrama',
        email: 'diego.valderrama@gmail.com',
        avatar: 'img/Diego_Valderrama.png',
        level: 'oro',
        points: 2450,
        joinDate: new Date().toISOString()
    };

    userData = mockUser;
    localStorage.setItem('leacUser', JSON.stringify(mockUser));
    
    updateUserInterface();
    closeModal.click();
    
    // Mostrar notificación de bienvenida
    showNotification('¡Bienvenido a LEAC! Has recibido 500 puntos de regalo.', 'success');
}

// Actualizar interfaz de usuario
function updateUserInterface() {
    const loginBtn = document.getElementById('loginBtn');
    const userProfile = document.getElementById('userProfile');
    const userAvatar = document.getElementById('userAvatar');
    const userName = document.getElementById('userName');
    const userLevel = document.getElementById('userLevel');

    if (userData) {
        loginBtn.classList.add('hidden');
        userProfile.classList.remove('hidden');
        userAvatar.src = userData.avatar;
        userName.textContent = userData.name;
        userLevel.textContent = userData.level.toUpperCase();
        userLevel.className = `px-2 py-1 text-xs rounded-full text-white ${getLevelColor(userData.level)}`;
    } else {
        loginBtn.classList.remove('hidden');
        userProfile.classList.add('hidden');
    }
}

// Obtener clase de color según el nivel
function getLevelColor(level) {
    switch (level.toLowerCase()) {
        case 'plata': return 'bg-gray-400';
        case 'oro': return 'bg-yellow-400';
        case 'diamante': return 'bg-blue-400';
        default: return 'bg-gray-400';
    }
}

// Inicializar sistema de reservas
function initializeBookingSystem() {
    const reserveButtons = document.querySelectorAll('button[class*="bg-primary"]');
    
    reserveButtons.forEach(button => {
        if (button.textContent.includes('Reservar')) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                handleBooking(button);
            });
        }
    });
}

// Manejar reserva
function handleBooking(button) {
    if (!userData) {
        showNotification('Por favor inicia sesión para reservar.', 'warning');
        document.getElementById('loginBtn').click();
        return;
    }

    // Obtener información del destino desde la tarjeta
    const card = button.closest('.card-hover') || button.closest('.bg-white');
    const destination = card.querySelector('h3').textContent;
    const price = card.querySelector('.text-2xl.font-bold').textContent;
    
    showBookingModal(destination, price);
}

// Mostrar modal de reserva
function showBookingModal(destination, price) {
    const modal = createBookingModal(destination, price);
    document.body.appendChild(modal);
    
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
}

// Crear modal de reserva
function createBookingModal(destination, price) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-xl p-8 max-w-lg w-full max-h-screen overflow-y-auto">
            <div class="text-center mb-6">
                <h3 class="font-display text-2xl font-bold text-primary mb-2">Reservar ${destination}</h3>
                <p class="text-gray-600">Completa los detalles de tu viaje</p>
            </div>
            
            <form id="bookingForm" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de inicio</label>
                    <input type="date" id="startDate" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Número de personas</label>
                    <select id="numPeople" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        <option value="1">1 persona</option>
                        <option value="2">2 personas</option>
                        <option value="3">3 personas</option>
                        <option value="4">4 personas</option>
                        <option value="5">5+ personas</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Tipo de paquete</label>
                    <select id="packageType" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        <option value="basic">Básico - ${price}</option>
                        <option value="premium">Premium - $${(parseInt(price.replace('$', '')) * 1.5).toFixed(0)}</option>
                        <option value="luxury">Lujo - $${(parseInt(price.replace('$', '')) * 2).toFixed(0)}</option>
                    </select>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-4">
                    <h4 class="font-semibold text-lg mb-2">Resumen de precio</h4>
                    <div class="flex justify-between mb-1">
                        <span>Paquete seleccionado:</span>
                        <span id="selectedPrice">${price}</span>
                    </div>
                    <div class="flex justify-between mb-1">
                        <span>Personas:</span>
                        <span id="peopleCount">1</span>
                    </div>
                    <div class="flex justify-between mb-1">
                        <span>Descuento nivel ${userData.level}:</span>
                        <span id="levelDiscount" class="text-green-600">-${getLevelDiscount(userData.level)}%</span>
                    </div>
                    <div class="border-t pt-2 mt-2">
                        <div class="flex justify-between font-bold text-lg">
                            <span>Total:</span>
                            <span id="totalPrice" class="text-primary">${price}</span>
                        </div>
                    </div>
                </div>
                
                <div class="space-y-3">
                    <h4 class="font-semibold text-lg">Método de pago</h4>
                    
                    <div class="space-y-2">
                        <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="paymentMethod" value="yape" class="mr-3">
                            <span class="flex items-center">
                                <span class="mr-2">📱</span>
                                Yape (QR)
                            </span>
                        </label>
                        
                        <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="paymentMethod" value="paypal" class="mr-3">
                            <span class="flex items-center">
                                <span class="mr-2">💳</span>
                                PayPal
                            </span>
                        </label>
                        
                        <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="paymentMethod" value="card" class="mr-3">
                            <span class="flex items-center">
                                <span class="mr-2">💳</span>
                                Tarjeta de Crédito
                            </span>
                        </label>
                        
                        <label class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="paymentMethod" value="transfer" class="mr-3">
                            <span class="flex items-center">
                                <span class="mr-2">🏦</span>
                                Transferencia Bancaria
                            </span>
                        </label>
                    </div>
                </div>
                
                <div class="flex space-x-4 pt-4">
                    <button type="button" class="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition-colors" onclick="closeBookingModal()">
                        Cancelar
                    </button>
                    <button type="submit" class="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors">
                        Confirmar Reserva
                    </button>
                </div>
            </form>
        </div>
    `;
    
    // Agregar eventos
    const form = modal.querySelector('#bookingForm');
    const numPeople = modal.querySelector('#numPeople');
    const packageType = modal.querySelector('#packageType');
    
    numPeople.addEventListener('change', updateBookingPrice);
    packageType.addEventListener('change', updateBookingPrice);
    form.addEventListener('submit', handleBookingSubmit);
    
    // Establecer fecha mínima como hoy
    const startDate = modal.querySelector('#startDate');
    const today = new Date().toISOString().split('T')[0];
    startDate.min = today;
    
    return modal;
}

// Actualizar precio de reserva
function updateBookingPrice() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
    const numPeople = modal.querySelector('#numPeople').value;
    const packageType = modal.querySelector('#packageType');
    const selectedOption = packageType.selectedOptions[0];
    const basePrice = parseInt(selectedOption.text.match(/\$(\d+)/)[1]);
    
    const total = basePrice * numPeople;
    const discount = total * (getLevelDiscount(userData.level) / 100);
    const finalPrice = total - discount;
    
    modal.querySelector('#peopleCount').textContent = numPeople;
    modal.querySelector('#totalPrice').textContent = `$${finalPrice.toFixed(0)}`;
}

// Obtener porcentaje de descuento según nivel
function getLevelDiscount(level) {
    switch (level.toLowerCase()) {
        case 'plata': return 5;
        case 'oro': return 10;
        case 'diamante': return 15;
        default: return 0;
    }
}

// Manejar envío de reserva
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
    const formData = new FormData(e.target);
    
    // Simular proceso de reserva
    showNotification('Procesando reserva...', 'info');
    
    setTimeout(() => {
        const bookingId = 'BK' + Date.now().toString().slice(-6);
        showNotification(`¡Reserva confirmada! Código: ${bookingId}`, 'success');
        
        // Actualizar puntos del usuario
        const pointsEarned = Math.floor(Math.random() * 500) + 100;
        userData.points += pointsEarned;
        localStorage.setItem('leacUser', JSON.stringify(userData));
        
        closeBookingModal();
    }, 2000);
}

// Cerrar modal de reserva
function closeBookingModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50:not(#loginModal)');
    if (modal) {
        anime({
            targets: modal,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => {
                modal.remove();
            }
        });
    }
}

// Inicializar efectos al hacer scroll
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutQuad',
                    delay: anime.stagger(100)
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación al scroll
    const animateElements = document.querySelectorAll('.card-hover, .bg-white');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${getNotificationColor(type)}`;
    notification.innerHTML = `
        <div class="flex items-center">
            <span class="mr-2">${getNotificationIcon(type)}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuad',
            complete: () => {
                notification.remove();
            }
        });
    }, 4000);
}

// Obtener color de notificación
function getNotificationColor(type) {
    switch (type) {
        case 'success': return 'bg-green-500 text-white';
        case 'warning': return 'bg-yellow-500 text-white';
        case 'error': return 'bg-red-500 text-white';
        default: return 'bg-blue-500 text-white';
    }
}

// Obtener icono de notificación
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return '✅';
        case 'warning': return '⚠️';
        case 'error': return '❌';
        default: return 'ℹ️';
    }
}

// Funciones de utilidad
function formatPrice(price) {
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('es-PE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Exportar funciones para otras páginas
window.LEAC = {
    showNotification,
    formatPrice,
    formatDate,
    userData,
    updateUserInterface
};

// Cerrar sesión
function logout() {
    localStorage.removeItem('leacUser');
    userData = null;
    updateUserInterface();
    showNotification('Sesión cerrada correctamente.', 'info');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Asignar evento al botón de cerrar sesión (si existe)
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
});

// Proteger perfil.html
if (window.location.pathname.includes('perfil.html')) {
    const savedUser = localStorage.getItem('leacUser');
    if (!savedUser) {
        alert('Por favor inicia sesión para acceder al perfil.');
        window.location.href = 'index.html';
    }
}

// Botones del hero
document.addEventListener('DOMContentLoaded', () => {
    const btnComenzar = document.getElementById('btnComenzarAventura');
    const btnVerDestinos = document.getElementById('btnVerDestinos');

    if (btnComenzar) {
        btnComenzar.addEventListener('click', () => {
            document.getElementById('destinos')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (btnVerDestinos) {
        btnVerDestinos.addEventListener('click', () => {
            window.location.href = 'destinos.html';
        });
    }
});

// Cargar datos del usuario en el formulario de edición
if (window.location.pathname.includes('perfil.html')) {
    const savedUser = JSON.parse(localStorage.getItem('leacUser'));
    if (savedUser) {
        document.getElementById('editName').value = savedUser.name;
        document.getElementById('editEmail').value = savedUser.email;
        document.getElementById('editAvatar').src = savedUser.avatar;

        // Actualizar datos al enviar formulario
        document.getElementById('editProfileForm').addEventListener('submit', function (e) {
            e.preventDefault();
            savedUser.name = document.getElementById('editName').value;
            savedUser.email = document.getElementById('editEmail').value;
            const newAvatar = document.getElementById('newAvatar').files[0];
            if (newAvatar) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    savedUser.avatar = event.target.result;
                    localStorage.setItem('leacUser', JSON.stringify(savedUser));
                    showNotification('Perfil actualizado con nueva foto.', 'success');
                    location.reload();
                };
                reader.readAsDataURL(newAvatar);
            } else {
                localStorage.setItem('leacUser', JSON.stringify(savedUser));
                showNotification('Perfil actualizado.', 'success');
                location.reload();
            }
        });
    }
}

// Canjear puntos
function canjearPuntos() {
    const puntos = userData.points;
    if (puntos >= 500) {
        const usados = 500;
        userData.points -= usados;
        localStorage.setItem('leacUser', JSON.stringify(userData));
        showNotification(`¡Canjeaste 500 puntos por un descuento!`, 'success');
        updateUserInterface();
    } else {
        showNotification('Necesitas al menos 500 puntos para canjear.', 'warning');
    }
}

// Asignar evento al botón de canjear
document.addEventListener('DOMContentLoaded', () => {
    const btnCanjear = document.getElementById('btnCanjearPuntos');
    if (btnCanjear) {
        btnCanjear.addEventListener('click', canjearPuntos);
    }
});