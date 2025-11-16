/**
 * JAVASCRIPT PARA LA PÁGINA PROMOCIONAL DE 8 BIT BLOOD
 * NOMBRE DE LA COMPAÑÍA: 8 BIT BLOOD - MANTENER SIEMPRE
 */

// Variables globales
let currentSection = 0;
const sections = ['inicio', 'nosotros', 'servicios', 'portafolio', 'contacto'];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    inicializarNavegacion();
    inicializarScrollEffects();
    inicializarAnimaciones();
    inicializarFormulario();
    inicializarEfectosPixelArt();

    // Actualizar navegación activa al hacer scroll
    window.addEventListener('scroll', actualizarNavegacionActiva);
});

// Navegación
function inicializarNavegacion() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Smooth scroll para enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Cerrar menú móvil si está abierto
                if (navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });

    // Toggle menú móvil
    hamburger.addEventListener('click', toggleMobileMenu);

    // Cerrar menú móvil al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function actualizarNavegacionActiva() {
    const scrollPosition = window.scrollY;

    sections.forEach((sectionId, index) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const elementTop = element.offsetTop - 100;
            const elementBottom = elementTop + element.offsetHeight;

            if (scrollPosition >= elementTop && scrollPosition <= elementBottom) {
                currentSection = index;

                // Actualizar navegación activa
                document.querySelectorAll('.nav-link').forEach((link, linkIndex) => {
                    if (linkIndex === index) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        }
    });
}

// Efectos de scroll
function inicializarScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos para animación
    const animatedElements = document.querySelectorAll(
        '.service-card, .portfolio-item, .stat, .about-text, .contact-info'
    );

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Animaciones
function inicializarAnimaciones() {
    // Animación de partículas pixel art
    crearParticulasPixelArt();

    // Animación del header al hacer scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// Formulario de contacto
function inicializarFormulario() {
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Obtener datos del formulario
            const formData = new FormData(this);
            const name = formData.get('name') || this.querySelector('input[type="text"]').value;
            const email = formData.get('email') || this.querySelector('input[type="email"]').value;
            const subject = formData.get('subject') || this.querySelector('input[type="text"]:nth-child(3)').value;
            const message = formData.get('message') || this.querySelector('textarea').value;

            // Validación básica
            if (!name || !email || !message) {
                mostrarNotificacion('Por favor completa todos los campos requeridos', 'error');
                return;
            }

            // Simular envío
            mostrarNotificacion('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');

            // Resetear formulario
            this.reset();
        });
    }
}

// Efectos pixel art
function inicializarEfectosPixelArt() {
    // Efecto hover en botones
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            crearEfectoPixel(this);
        });
    });

    // Efecto parallax en hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroPixelArt = document.querySelector('.hero-pixel-art');
        const rate = scrolled * -0.5;

        if (heroPixelArt) {
            heroPixelArt.style.transform = `translateY(${rate}px)`;
        }
    });
}

function crearEfectoPixel(element) {
    const rect = element.getBoundingClientRect();
    const pixel = document.createElement('div');

    pixel.style.position = 'fixed';
    pixel.style.width = '4px';
    pixel.style.height = '4px';
    pixel.style.backgroundColor = '#ff0040';
    pixel.style.left = (rect.left + Math.random() * rect.width) + 'px';
    pixel.style.top = (rect.top + Math.random() * rect.height) + 'px';
    pixel.style.pointerEvents = 'none';
    pixel.style.zIndex = '9999';
    pixel.style.borderRadius = '2px';

    document.body.appendChild(pixel);

    // Animar pixel
    const animation = pixel.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(1.5)', opacity: 0.8 },
        { transform: 'scale(0.5)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    });

    animation.onfinish = () => pixel.remove();
}

function crearParticulasPixelArt() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    function crearParticula() {
        const particula = document.createElement('div');
        particula.className = 'pixel-particula';

        // Posición aleatoria
        particula.style.left = Math.random() * 100 + '%';
        particula.style.top = Math.random() * 100 + '%';

        // Tamaño aleatorio
        const size = Math.random() * 4 + 2;
        particula.style.width = size + 'px';
        particula.style.height = size + 'px';

        // Color aleatorio
        const colors = ['#ff0040', '#00ffff', '#ffff00', '#ff8000'];
        particula.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Animación
        particula.style.animation = `particulaFloat ${Math.random() * 3 + 2}s linear infinite`;

        hero.appendChild(particula);

        // Remover después de la animación
        setTimeout(() => {
            if (particula.parentNode) {
                particula.remove();
            }
        }, 5000);
    }

    // Crear partículas periódicamente
    setInterval(crearParticula, 1000);
}

// Notificaciones
function mostrarNotificacion(mensaje, tipo = 'info') {
    // Remover notificaciones existentes
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${tipo}`;
    notification.textContent = mensaje;

    // Estilos de la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        backgroundColor: tipo === 'success' ? '#4CAF50' : tipo === 'error' ? '#f44336' : '#2196F3',
        color: '#ffffff',
        borderRadius: '8px',
        fontFamily: 'Press Start 2P, cursive',
        fontSize: '0.7rem',
        zIndex: '10000',
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
        border: '2px solid #333333',
        maxWidth: '300px'
    });

    document.body.appendChild(notification);

    // Remover después de 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 3000);
}

// Agregar estilos CSS para animaciones
const style = document.createElement('style');
style.textContent = `
    /* Animaciones para elementos */
    .service-card,
    .portfolio-item,
    .stat,
    .about-text,
    .contact-info {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }

    .service-card.animate-in,
    .portfolio-item.animate-in,
    .stat.animate-in,
    .about-text.animate-in,
    .contact-info.animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    /* Menú móvil */
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background: rgba(0, 0, 0, 0.95);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding-top: 2rem;
            transition: left 0.3s ease;
        }

        .nav-menu.active {
            left: 0;
        }

        .nav-menu li {
            margin: 1rem 0;
        }

        .nav-link {
            font-size: 1rem;
            padding: 1rem 2rem;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }

    /* Partículas pixel art */
    .pixel-particula {
        position: absolute;
        pointer-events: none;
        border-radius: 2px;
        z-index: 1;
    }

    @keyframes particulaFloat {
        0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) translateX(100px);
            opacity: 0;
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }

    /* Navegación activa */
    .nav-link.active {
        background-color: #ff0040;
        border-color: #ff0040;
    }
`;

document.head.appendChild(style);
