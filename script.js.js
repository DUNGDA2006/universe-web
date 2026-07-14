// ===== 1. AOS SCROLL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        mirror: false
    });
});

// ===== 2. INTERACTIVE BUTTONS =====
document.getElementById('exploreBtn').addEventListener('click', function() {
    // Hiệu ứng click
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 150);

    // Scroll xuống gallery
    const gallery = document.querySelector('.gallery-section');
    gallery.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    showToast('🚀 Bắt đầu hành trình khám phá vũ trụ!');
});

document.getElementById('magicBtn').addEventListener('click', function() {
    // Hiệu ứng nút
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 150);

    // Đổi màu gradient và tạo hiệu ứng ngôi sao rơi
    const gradientText = document.querySelector('.gradient-text');
    const colors = [
        'linear-gradient(135deg, #7c3aed, #a855f7, #d946ef, #ec4899)',
        'linear-gradient(135deg, #f472b6, #fb923c, #fbbf24, #f59e0b)',
        'linear-gradient(135deg, #34d399, #3b82f6, #8b5cf6, #7c3aed)',
        'linear-gradient(135deg, #f472b6, #ec4899, #a855f7, #7c3aed)',
        'linear-gradient(135deg, #06b6d4, #3b82f6, #8b5cf6, #d946ef)'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    gradientText.style.background = randomColor;
    gradientText.style.backgroundSize = '300% 300%';
    gradientText.style.webkitBackgroundClip = 'text';
    gradientText.style.webkitTextFillColor = 'transparent';
    gradientText.style.backgroundClip = 'text';
    gradientText.style.animation = 'none';
    setTimeout(() => {
        gradientText.style.animation = 'gradientShift 4s ease-in-out infinite';
    }, 10);

    // Tạo hiệu ứng sao băng
    createShootingStar();

    showToast('✨ Phép màu vũ trụ đã được kích hoạt!');
});

// ===== 3. SHOOTING STAR EFFECT =====
function createShootingStar() {
    const star = document.createElement('div');
    star.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: white;
        border-radius: 50%;
        box-shadow: 0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(124,58,237,0.6);
        z-index: 9999;
        pointer-events: none;
        top: ${Math.random() * 30}%;
        left: ${Math.random() * 70}%;
    `;
    document.body.appendChild(star);

    // Tạo đuôi sao băng
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 80px;
        height: 2px;
        background: linear-gradient(to right, rgba(255,255,255,0), rgba(255,255,255,0.8));
        z-index: 9998;
        pointer-events: none;
        transform: rotate(45deg);
        top: ${parseFloat(star.style.top) + 5}px;
        left: ${parseFloat(star.style.left) - 40}px;
        opacity: 0;
    `;
    document.body.appendChild(trail);

    // Di chuyển sao băng
    let x = parseFloat(star.style.left);
    let y = parseFloat(star.style.top);
    let opacity = 1;

    const animate = setInterval(() => {
        x += 3;
        y += 3;
        opacity -= 0.02;

        star.style.left = x + '%';
        star.style.top = y + '%';
        star.style.opacity = opacity;

        trail.style.left = (x - 5) + '%';
        trail.style.top = (y - 5) + '%';
        trail.style.opacity = opacity;

        if (opacity <= 0) {
            clearInterval(animate);
            star.remove();
            trail.remove();
        }
    }, 16);
}

// ===== 4. TOAST NOTIFICATION =====
function showToast(message) {
    const oldToast = document.querySelector('.toast-notification');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255,255,255,0.05);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255,255,255,0.1);
        color: #fff;
        padding: 1rem 2.5rem;
        border-radius: 60px;
        font-weight: 500;
        font-size: 0.95rem;
        z-index: 9999;
        box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        animation: fadeInUp 0.5s ease;
        transition: opacity 0.5s ease;
        font-family: 'Orbitron', sans-serif;
        letter-spacing: 0.5px;
        background: rgba(0,0,0,0.7);
        border: 1px solid rgba(124,58,237,0.3);
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3500);
}

// ===== 5. MOUSE PARALLAX =====
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.feature-card');
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    cards.forEach((card, index) => {
        const speed = 8 + index * 2;
        const x = mouseX * speed;
        const y = mouseY * speed;
        card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-10px) scale(1.02)`;
    });
});

document.addEventListener('mouseleave', function() {
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.style.transform = '';
    });
});

// ===== 6. AUTO SHOOTING STARS =====
setInterval(() => {
    if (Math.random() < 0.2) {
        createShootingStar();
    }
}, 5000);

// ===== 7. RANDOM STAR TWINKLE =====
setInterval(() => {
    const stars = document.querySelectorAll('.gallery-item, .feature-card');
    stars.forEach(star => {
        if (Math.random() < 0.1) {
            star.style.transition = 'all 0.1s ease';
            star.style.opacity = '0.7';
            setTimeout(() => {
                star.style.opacity = '1';
            }, 200);
        }
    });
}, 3000);

console.log('🌌 Vũ trụ đã sẵn sàng!');
console.log('🚀 Hành trình khám phá bắt đầu!');