// Menunggu DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Menambahkan class loaded ke body untuk animasi fade in
    document.body.classList.add('loaded');
    
    // Elemen navigasi
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Fungsi untuk mengganti halaman
    function switchPage(pageId) {
        // Menyembunyikan semua halaman
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // Menampilkan halaman yang dipilih
        const activePage = document.getElementById(pageId + '-page');
        if (activePage) {
            activePage.classList.add('active');
        }
        
        // Memperbarui status aktif navigasi
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Menutup menu navigasi di perangkat mobile
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
        
        // Scroll ke atas halaman
        window.scrollTo(0, 0);
    }
    
    // Menangani klik pada navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            switchPage(pageId);
            
            // Memainkan suara klik jika ada
            const clickSound = document.getElementById('clickSound');
            if (clickSound) {
                clickSound.currentTime = 0;
                clickSound.play();
            }
        });
    });
    
    // Menangani toggle menu di perangkat mobile
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Menangani klik di luar menu untuk menutupnya di perangkat mobile
    document.addEventListener('click', function(e) {
        if (navMenu && menuToggle) {
            if (!e.target.closest('nav') && !e.target.closest('.menu-toggle')) {
                navMenu.classList.remove('active');
            }
        }
    });
    
    // Menangani pengiriman formulir kontak
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulasi pengiriman formulir
            alert('Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda segera.');
            
            // Reset formulir
            contactForm.reset();
        });
    }
    
    // Inisialisasi halaman pertama (Beranda)
    switchPage('home');
    
    // Fungsi untuk menambahkan tooltip pada step proses
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        const stepTitle = step.querySelector('h3').textContent;
        const tooltip = document.createElement('div');
        tooltip.className = 'step-tooltip';
        tooltip.textContent = 'Klik untuk detail';
        step.appendChild(tooltip);
        
        // Efek fade-in saat scroll untuk step
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(step);
    });
    
    // Efek hover untuk kartu batik
    const batikCards = document.querySelectorAll('.batik-card');
    batikCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Simple Carousel Version
function simpleCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    let current = 0;
    
    // Show slide function
    function showSlide(n) {
        // Hide all slides
        slides.forEach(slide => {
            slide.style.display = 'none';
            slide.classList.remove('active');
        });
        
        // Remove active from all dots
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide
        if (slides[n]) {
            slides[n].style.display = 'flex';
            slides[n].classList.add('active');
        }
        
        // Activate current dot
        if (dots[n]) {
            dots[n].classList.add('active');
        }
        
        current = n;
    }
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.onclick = function() {
            showSlide(index);
        };
    });
    
    // Event listeners for buttons
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        prevBtn.onclick = function() {
            let newIndex = current - 1;
            if (newIndex < 0) newIndex = slides.length - 1;
            showSlide(newIndex);
        };
    }
    
    if (nextBtn) {
        nextBtn.onclick = function() {
            let newIndex = current + 1;
            if (newIndex >= slides.length) newIndex = 0;
            showSlide(newIndex);
        };
    }
    
    // Initialize
    showSlide(0);
    
    // Auto-play
    setInterval(() => {
        let newIndex = current + 1;
        if (newIndex >= slides.length) newIndex = 0;
        showSlide(newIndex);
    }, 5000);
}

// Initialize
if (document.querySelector('.carousel-slide')) {
    simpleCarousel();
}
// STATS CAROUSEL FUNCTIONALITY
function initStatsCarousel() {
    console.log('Initializing stats carousel...');
    
    const carousel = document.querySelector('.stats-carousel');
    if (!carousel) {
        console.log('No stats carousel found');
        return;
    }
    
    // Get all elements
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.dot');
    const prevBtn = carousel.querySelector('.prev-btn');
    const nextBtn = carousel.querySelector('.next-btn');
    const playBtn = carousel.querySelector('.play-btn');
    const pauseBtn = carousel.querySelector('.pause-btn');
    const currentSlideSpan = carousel.querySelector('.current-slide');
    const totalSlidesSpan = carousel.querySelector('.total-slides');
    
    console.log('Elements found:', {
        slides: slides.length,
        dots: dots.length,
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn
    });
    
    let currentSlide = 0;
    let autoPlayInterval;
    let isAutoPlaying = true; // Start with auto-play on
    
    // Initialize
    if (totalSlidesSpan) {
        totalSlidesSpan.textContent = slides.length;
    }
    
    // Update slide function
    function updateSlide(newIndex) {
        console.log(`Changing slide from ${currentSlide} to ${newIndex}`);
        
        // Remove active class from current slide
        if (slides[currentSlide]) {
            slides[currentSlide].classList.remove('active');
        }
        
        // Remove active class from current dot
        if (dots[currentSlide]) {
            dots[currentSlide].classList.remove('active');
        }
        
        // Update current slide index
        currentSlide = newIndex;
        
        // Add active class to new slide
        if (slides[currentSlide]) {
            slides[currentSlide].classList.add('active');
        }
        
        // Add active class to new dot
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
        
        // Update slide counter
        if (currentSlideSpan) {
            currentSlideSpan.textContent = currentSlide + 1;
        }
        
        // Animate circle progress
        const currentCircle = slides[currentSlide]?.querySelector('.circle-fill');
        if (currentCircle) {
            const percent = currentCircle.parentElement.getAttribute('data-percent') || '100';
            animateCircle(currentCircle, parseInt(percent));
        }
        
        // Animate numbers
        const currentStat = slides[currentSlide]?.querySelector('.stat-number[data-count]');
        if (currentStat) {
            animateNumber(currentStat);
        }
    }
    
    // Animate circle progress
    function animateCircle(circle, percent) {
        const radius = 90;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;
        
        circle.style.strokeDashoffset = offset;
    }
    
    // Animate number counting
    function animateNumber(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 1500;
        const step = target / (duration / 16);
        
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
    
    // Next slide
    function nextSlide() {
        const newIndex = (currentSlide + 1) % slides.length;
        updateSlide(newIndex);
    }
    
    // Previous slide
    function prevSlide() {
        const newIndex = (currentSlide - 1 + slides.length) % slides.length;
        updateSlide(newIndex);
    }
    
    // Auto-play functions
    function startAutoPlay() {
        if (isAutoPlaying) return;
        
        console.log('Starting auto-play');
        isAutoPlaying = true;
        
        if (playBtn) playBtn.classList.remove('active');
        if (pauseBtn) pauseBtn.classList.add('active');
        
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        console.log('Stopping auto-play');
        isAutoPlaying = false;
        
        if (playBtn) playBtn.classList.add('active');
        if (pauseBtn) pauseBtn.classList.remove('active');
        
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }
    
    // Toggle auto-play
    function toggleAutoPlay() {
        if (isAutoPlaying) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    }
    
    // EVENT LISTENERS
    
    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            console.log('Prev button clicked');
            e.stopPropagation();
            stopAutoPlay();
            prevSlide();
        });
    }
    
    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            console.log('Next button clicked');
            e.stopPropagation();
            stopAutoPlay();
            nextSlide();
        });
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function(e) {
            console.log(`Dot ${index} clicked`);
            e.stopPropagation();
            stopAutoPlay();
            updateSlide(index);
        });
    });
    
    // Play/Pause buttons
    if (playBtn) {
        playBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            startAutoPlay();
        });
    }
    
    if (pauseBtn) {
        pauseBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            stopAutoPlay();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const carouselSection = document.querySelector('.stats-carousel-section');
        if (!carouselSection) return;
        
        const rect = carouselSection.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInView) {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    stopAutoPlay();
                    prevSlide();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    stopAutoPlay();
                    nextSlide();
                    break;
                case ' ':
                    e.preventDefault();
                    toggleAutoPlay();
                    break;
            }
        }
    });
    
    // Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    carousel.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left - next
            stopAutoPlay();
            nextSlide();
        }
        
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right - previous
            stopAutoPlay();
            prevSlide();
        }
    }
    
    // Initialize first slide
    updateSlide(0);
    
    // Start auto-play
    setTimeout(() => {
        startAutoPlay();
    }, 3000);
}

// Initialize carousel when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing all features');
    
    // Initialize stats carousel if it exists
    if (document.querySelector('.stats-carousel')) {
        console.log('Stats carousel found, initializing...');
        initStatsCarousel();
    } else {
        console.log('No stats carousel found on page');
    }
    
    // Make sure buttons are clickable
    document.querySelectorAll('button').forEach(button => {
        button.style.cursor = 'pointer';
        button.style.pointerEvents = 'auto';
    });
});

// Data
let currentSlideIndex = 0;
const slides = [
    {num: "300+", title: "Motif Batik", desc: "Lebih dari 300 ragam motif batik Indonesia"},
    {num: "34", title: "Provinsi", desc: "Semua 34 provinsi memiliki batik khas daerah masing-masing"},
    {num: "2009", title: "Pengakuan UNESCO", desc: "Tahun batik diakui sebagai Warisan Budaya Dunia"},
    {num: "500+", title: "Tahun Sejarah", desc: "Perjalanan panjang batik Indonesia lebih dari 5 abad"}
];

// Elements
const circleContainer = document.querySelector('[style*="position: relative; width: 220px; height: 220px"]');
const counterEl = document.getElementById('counter');

// Update slide with animation
function updateSlide() {
    const slide = slides[currentSlideIndex];
    
    // Update circle container content
    circleContainer.innerHTML = `
        <!-- Circle Background -->
        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; border: 5px solid #D2691E; background: rgba(255,255,255,0.1); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; text-align: center; transition: all 0.5s ease;">
            <!-- Animated Number -->
            <div style="font-size: 48px; font-weight: bold; margin-bottom: 10px; transition: all 0.5s ease;">
                ${slide.num}
            </div>
            
            <!-- Animated Title -->
            <div style="font-size: 18px; font-weight: bold; margin-bottom: 5px; transition: all 0.5s ease;">
                ${slide.title}
            </div>
            
            <!-- Animated Description -->
            <div style="font-size: 12px; line-height: 1.3; max-width: 180px; transition: all 0.5s ease;">
                ${slide.desc}
            </div>
        </div>
    `;
    
    counterEl.textContent = currentSlideIndex + 1;
    
    // Update dots
    updateDots();
}

// Update navigation dots
function updateDots() {
    const dots = document.querySelectorAll('[onclick^="goToSlide"]');
    dots.forEach((dot, i) => {
        // Add scale animation to active dot
        if (i === currentSlideIndex) {
            dot.style.background = 'white';
            dot.style.transform = 'scale(1.3)';
            dot.style.boxShadow = '0 0 10px rgba(255,255,255,0.5)';
        } else {
            dot.style.background = 'gray';
            dot.style.transform = 'scale(1)';
            dot.style.boxShadow = 'none';
        }
    });
}

// Navigation functions
function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    updateSlide();
    resetAutoPlay();
}

function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    updateSlide();
    resetAutoPlay();
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateSlide();
    resetAutoPlay();
}

// Auto-play
let autoPlayInterval;

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

// Initialize
updateSlide();
startAutoPlay();

// Hover effects for buttons
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
    });
    
    btn.addEventListener('mouseleave', function() {
        if (!this.onclick || !this.onclick.toString().includes('goToSlide') || 
            !this.style.background.includes('white')) {
            this.style.transform = 'scale(1)';
        }
        this.style.boxShadow = 'none';
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    /* Fade animation for circle content */
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }
    
    /* Number pulse animation */
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    /* Apply animations to circle */
    [style*="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%"] {
        animation: fadeIn 0.5s ease-out;
    }
    
    [style*="font-size: 48px; font-weight: bold"] {
        animation: pulse 0.5s ease 0.3s;
    }
    
    button {
        transition: all 0.3s ease !important;
    }
`;
document.head.appendChild(style);