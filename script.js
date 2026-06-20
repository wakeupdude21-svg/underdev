// Minimal — just a subtle cursor-following warm light
(function initCursorGlow() {
    const glow = document.createElement('div');
    glow.setAttribute('aria-hidden', 'true');

    Object.assign(glow.style, {
        position: 'fixed',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184,134,11,0.045) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: '0',
        transform: 'translate(-50%, -50%)',
        transition: 'opacity 0.4s ease',
    });

    document.body.appendChild(glow);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        glow.style.opacity = '1';
    });

    function animate() {
        curX += (mouseX - curX) * 0.08;
        curY += (mouseY - curY) * 0.08;
        glow.style.left = curX + 'px';
        glow.style.top = curY + 'px';
        requestAnimationFrame(animate);
    }

    animate();
})();
