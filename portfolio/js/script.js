// 부드러운 스크롤 네비게이션
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 스크롤 시 네비게이션 활성화
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    }
});

// 페이지 로드 시 애니메이션
window.addEventListener('load', () => {
    // 프로젝트 카드 애니메이션
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // 스킬 항목 애니메이션
    const skillItems = document.querySelectorAll('.skill-category li');
    skillItems.forEach((item, index) => {
        item.style.transform = 'translateX(-10px)';
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.transform = 'translateX(0)';
        }, 50 * index);
    });
});

// 스크롤 감지 - 섹션 하이라이트
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 섹션에 옵저버 적용
document.querySelectorAll('section').forEach(section => {
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});

// 카드 틸트 효과
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const tiltX = (y / rect.height) * -8;
        const tiltY = (x / rect.width) * 8;
        card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        card.style.transition = 'transform 0.12s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.45s cubic-bezier(.2,.9,.2,1)';
    });
});

// 프로젝트 버튼 ripple effect
document.querySelectorAll('.project-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const circle = document.createElement('span');
        const diameter = Math.max(btn.clientWidth, btn.clientHeight);
        const rect = btn.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${e.clientX - rect.left - diameter/2}px`;
        circle.style.top = `${e.clientY - rect.top - diameter/2}px`;
        circle.classList.add('ripple');
        const existing = btn.getElementsByClassName('ripple')[0];
        if (existing) existing.remove();
        btn.appendChild(circle);
        setTimeout(() => circle.remove(), 600);
    });
});

// Background animated colorful balls (canvas)
(function(){
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    const DPR = window.devicePixelRatio || 1;

    function resize(){
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * DPR);
        canvas.height = Math.round(height * DPR);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(DPR,0,0,DPR,0,0);
    }

    function rand(min, max){ return Math.random()*(max-min)+min }

    // subtle, sophisticated color palette (hue, sat, light ranges)
    const PALETTE = [
        {h:210, s:75, l:55}, // calm blue
        {h:260, s:60, l:60}, // soft purple
        {h:190, s:60, l:55}, // teal
        {h:330, s:65, l:58}, // warm magenta
        {h:30,  s:70, l:60}  // coral accent
    ];

    class Particle{
        constructor(){ this.reset(); }
        reset(){
            this.x = rand(0, width);
            this.y = rand(0, height);
            this.vx = rand(-0.6, 0.6);
            this.vy = rand(-0.4, 0.4);
            // increase radii (about 4x larger)
                this.r = rand(80, 320);
            // pick palette base and add slight variation
            const base = PALETTE[Math.floor(rand(0, PALETTE.length))];
            this.h = Math.floor(base.h + rand(-8, 8));
            this.s = Math.max(45, Math.min(88, base.s + rand(-8, 6)));
            this.l = Math.max(40, Math.min(70, base.l + rand(-6, 6)));
            this.a = rand(0.25, 0.9);
                    // precompute stable disc variants to avoid per-frame flicker
                    this.discCount = 1 + Math.floor(rand(0,2));
                    this.discs = [];
                    for (let i=0;i<this.discCount;i++){
                        this.discs.push({
                            ox: rand(-this.r*0.04, this.r*0.04),
                            oy: rand(-this.r*0.04, this.r*0.04),
                            radiusFactor: rand(0.7, 1),
                            alphaFactor: rand(0.85, 1)
                        });
                    }
        }
        step(){
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < -this.r) this.x = width + this.r;
            if (this.x > width + this.r) this.x = -this.r;
            if (this.y < -this.r) this.y = height + this.r;
            if (this.y > height + this.r) this.y = -this.r;
        }
        draw(){
                // circular particles: use precomputed disc variants to keep visuals stable
                for (let i=0;i<this.discCount;i++){
                    const d = this.discs[i];
                    const ox = d.ox;
                    const oy = d.oy;
                    const radius = this.r * d.radiusFactor;
                    const alpha = this.a * d.alphaFactor;

                    const g = ctx.createRadialGradient(this.x+ox, this.y+oy, 0, this.x+ox, this.y+oy, radius);
                    g.addColorStop(0, `hsla(${this.h},${this.s}%,${this.l}%,${alpha})`);
                    g.addColorStop(0.45, `hsla(${this.h},${Math.max(50,this.s-6)}%,${Math.max(48,this.l-4)}%,${alpha*0.6})`);
                    g.addColorStop(0.9, `hsla(${this.h},${Math.max(44,this.s-10)}%,${Math.max(40,this.l-8)}%,${alpha*0.08})`);
                    g.addColorStop(1, `hsla(${this.h},${Math.max(40,this.s-12)}%,${Math.max(36,this.l-12)}%,0)`);

                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(this.x+ox, this.y+oy, radius, 0, Math.PI*2);
                    ctx.fill();
                }
        }
    }

    function init(){
        resize();
        particles = [];
        // reduce count to roughly 1/4 of previous density
        const count = Math.min(40, Math.floor(width/160));
        for (let i=0;i<count;i++) particles.push(new Particle());
    }

    let last = performance.now();
    let rafId = null;
    function loop(t){
        const dt = Math.min(40, t - last);
        last = t;
        ctx.clearRect(0,0,width,height);
        // use 'screen' blending for smoother color mixing
        ctx.globalCompositeOperation = 'screen';
        for (const p of particles){ p.step(); p.draw(); }
        ctx.globalCompositeOperation = 'source-over';
        rafId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', init);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        } else {
            last = performance.now();
            if (!rafId) rafId = requestAnimationFrame(loop);
        }
    });

    init();
    rafId = requestAnimationFrame(loop);
})();