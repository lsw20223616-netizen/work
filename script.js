document.addEventListener('DOMContentLoaded', () => {
    // 1. Slogan Typing Engine (Samsung Vibe)
    const sloganElement = document.getElementById('typing-slogan');
    const sloganText = 'Enabling the Future of \nSemiconductor Materials \nwith AI Intelligence';
    let index = 0;

    function type() {
        if (index < sloganText.length) {
            const char = sloganText.charAt(index);
            if (char === '\n') {
                sloganElement.innerHTML += '<br>';
            } else {
                sloganElement.innerHTML += char;
            }
            index++;
            setTimeout(type, 40); // Slightly faster typing
        } else {
            // Highlighting
            const words = sloganElement.innerHTML;
            sloganElement.innerHTML = words.replace('Semiconductor Materials', '<span class="accent">Semiconductor Materials</span>');
        }
    }

    setTimeout(type, 600);

    // 2. Intersection Observer for Scroll Animations
    const animateElements = document.querySelectorAll('[data-animate]');
    
    const obsOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('is-active');
                }, delay * 1000);
            }
        });
    }, obsOptions);

    animateElements.forEach(el => obs.observe(el));

    // Force trigger for Hero section immediately
    const heroSection = document.getElementById('home');
    if (heroSection) {
        setTimeout(() => {
            heroSection.classList.add('is-active');
        }, 100);
    }

    // 3. Smooth Navigation
    document.querySelectorAll('nav a, .hero-btns a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 60,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. Contact Form Simulation
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.textContent;
            
            // 시뮬레이션: 버튼 상태 변경
            submitBtn.disabled = true;
            submitBtn.textContent = 'SENDING...';
            
            const userEmail = document.getElementById('email').value;
            const userName = document.getElementById('name').value;

            // 1.5초 후 성공 메시지 시뮬레이션
            setTimeout(() => {
                // 폼을 숨기고 성공 메시지 표시
                contactForm.innerHTML = `
                    <div class="success-simulation" style="text-align: center; padding: 40px 0; animation: scaleUp 0.5s ease;">
                        <div style="font-size: 3rem; color: var(--amk-blue); margin-bottom: 20px;">✓</div>
                        <h2 style="color: #fff; margin-bottom: 15px;">Email Sent Successfully!</h2>
                        <p style="color: var(--apple-muted); line-height: 1.6;">
                            Thanks, <strong>${userName}</strong>!<br>
                            Your message has been simulated to be sent.<br>
                            In a real production environment, this would be delivered to ljll0419@naver.com.<br>
                            A confirmation notice has been simulated for <strong>${userEmail}</strong>.
                        </p>
                        <button onclick="location.reload()" class="btn secondary-btn" style="margin-top: 30px;">Send Another Message</button>
                    </div>
                `;
                console.log(`Simulation: Email from ${userName} (${userEmail}) sent to ljll0419@naver.com`);
            }, 1500);
        });
    }

    console.log('AMK Portfolio: Cinematic Video Background Ready.');
});
