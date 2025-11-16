/**
 * JAVASCRIPT PARA LA PÁGINA WEB DE 8 BIT BLOOD
 * NOMBRE DE LA COMPAÑÍA: 8 BIT BLOOD - MANTENER SIEMPRE
 * 
 * Funcionalidades:
 * - Efectos de sangre interactivos
 * - Animaciones pixeladas
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.container');
    
    // Crear efecto de salpicadura de sangre al hacer clic
    container.addEventListener('click', (e) => {
        crearSalpicaduraSangre(e.clientX, e.clientY);
    });

    // Crear salpicaduras iniciales de sangre
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            crearSalpicaduraSangre(x, y);
        }, i * 200);
    }
});

/**
 * Crea una salpicadura de sangre en la posición especificada
 * @param {number} x - Posición horizontal
 * @param {number} y - Posición vertical
 */
function crearSalpicaduraSangre(x, y) {
    const salpicadura = document.createElement('div');
    salpicadura.className = 'blood-splatter';
    salpicadura.style.left = `${x}px`;
    salpicadura.style.top = `${y}px`;
    
    // Tamaño aleatorio para la salpicadura
    const tamaño = Math.random() * 10 + 5;
    salpicadura.style.width = `${tamaño}px`;
    salpicadura.style.height = `${tamaño}px`;
    
    // Rotación aleatoria
    salpicadura.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    // Duración aleatoria de la animación
    const duracion = Math.random() * 2 + 1;
    salpicadura.style.animation = `splatter ${duracion}s forwards`;
    
    document.body.appendChild(salpicadura);
    
    // Eliminar la salpicadura después de la animación
    setTimeout(() => {
        salpicadura.remove();
    }, duracion * 1000);
}
