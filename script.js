const N = 20; // تعداد قطعات اژدها
const dragon = document.getElementById('dragon');
const imageUrl = 'https://i.postimg.cc/Vv3ddyqW/1fe1e01051f150e2d737dc54a40b8e5c.jpg'; // ← لینک تصویر شما

// ایجاد قطعات اژدها — بدون هیچ تغییری در ظاهر
for (let i = 0; i < N; i++) {
    const segment = document.createElement('div');
    segment.className = 'segment';
    segment.style.backgroundImage = `url(${imageUrl})`;
    segment.style.backgroundSize = 'cover';
    segment.style.width = '80px';
    segment.style.height = '75px';
    segment.style.position = 'absolute';
    segment.style.transformOrigin = 'center';
    segment.style.opacity = 0.9 - i * 0.05;
    dragon.appendChild(segment);
}

const segments = document.querySelectorAll('.segment');

// متغیرها
let centerX = window.innerWidth / 2;
let centerY = window.innerHeight / 2;
let radius = Math.min(centerX, centerY) * 0.7;
let angle = 0;

function animate() {
    angle += 0.006;

    for (let i = 0; i < N; i++) {
        const seg = segments[i];
        const ratio = i / N;
        const currentAngle = angle + ratio * Math.PI * 0.5;
        const x = centerX + Math.cos(currentAngle) * radius * (1 - ratio * 0.3);
        const y = centerY + Math.sin(currentAngle) * radius * (1 - ratio * 0.3);
        const rotation = currentAngle + Math.PI / 2;
        const scale = 0.8 + 0.2 * (1 - ratio);

        seg.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}rad) scale(${scale})`;
        seg.style.opacity = 0.9 - ratio * 0.4;
    }

    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    centerX = window.innerWidth / 2;
    centerY = window.innerHeight / 2;
    radius = Math.min(centerX, centerY) * 0.7;
});