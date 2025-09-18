  document.addEventListener('DOMContentLoaded', function () {
            // ========== Main slider (image bg + text overlay) ==========
            const slides = Array.from(document.querySelectorAll('#home .slide'));
            const dotsContainer = document.getElementById('slide-dots');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const progressBar = document.getElementById('progress-bar');
            let currentSlide = 0;
            let slideInterval;

            // Create dots
            const dots = [];
            if (dotsContainer && slides.length) {
                slides.forEach((_, index) => {
                    const dot = document.createElement('button');
                    dot.type = 'button';
                    dot.className = 'slider-dot w-4 h-4 rounded-full bg-white opacity-50 focus:outline-none';
                    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
                    dot.addEventListener('click', () => {
                        goToSlide(index);
                        resetAuto();
                    });
                    dotsContainer.appendChild(dot);
                    dots.push(dot);
                });
            }

            function updateDots() {
                if (!dots.length) return;
                dots.forEach((dot, i) => {
                    dot.classList.toggle('opacity-100', i === currentSlide);
                    dot.classList.toggle('opacity-50', i !== currentSlide);
                    dot.classList.toggle('w-6', i === currentSlide);
                });
            }

            function showSlide(index) {
                if (!slides.length) return;
                
                // Hide all slides
                slides.forEach((s) => {
                    s.classList.remove('active');
                });
                
                // Show the current slide
                currentSlide = index;
                const currentSlideElement = slides[currentSlide];
                currentSlideElement.classList.add('active');
                
                // Reset and animate progress bar
                if (progressBar) {
                    progressBar.style.width = '0%';
                    setTimeout(() => {
                        progressBar.style.width = '100%';
                    }, 50);
                }
                
                updateDots();
            }

            function goToSlide(n) {
                showSlide((n + slides.length) % slides.length);
            }
            
            function nextSlide() { 
                goToSlide(currentSlide + 1); 
            }
            
            function prevSlide() { 
                goToSlide(currentSlide - 1); 
            }

            if (nextBtn) nextBtn.addEventListener('click', () => { 
                nextSlide(); 
                resetAuto(); 
            });
            
            if (prevBtn) prevBtn.addEventListener('click', () => { 
                prevSlide(); 
                resetAuto(); 
            });

            function startSlideShow() {
                stopSlideShow();
                slideInterval = setInterval(nextSlide, 5000);
            }
            
            function stopSlideShow() {
                if (slideInterval) clearInterval(slideInterval);
                slideInterval = null;
            }
            
            function resetAuto() {
                stopSlideShow();
                startSlideShow();
            }

            // Pause on hover
            const mainSliderEl = document.getElementById('home');
            if (mainSliderEl) {
                mainSliderEl.addEventListener('mouseenter', stopSlideShow);
                mainSliderEl.addEventListener('mouseleave', startSlideShow);
            }

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    prevSlide();
                    resetAuto();
                } else if (e.key === 'ArrowRight') {
                    nextSlide();
                    resetAuto();
                }
            });

            // Swipe support for touch devices
            let touchStartX = 0;
            let touchEndX = 0;
            
            if (mainSliderEl) {
                mainSliderEl.addEventListener('touchstart', (e) => {
                    touchStartX = e.changedTouches[0].screenX;
                }, false);
                
                mainSliderEl.addEventListener('touchend', (e) => {
                    touchEndX = e.changedTouches[0].screenX;
                    handleSwipe();
                }, false);
            }
            
            function handleSwipe() {
                const minSwipeDistance = 50;
                
                if (touchStartX - touchEndX > minSwipeDistance) {
                    // Swipe left
                    nextSlide();
                    resetAuto();
                } else if (touchEndX - touchStartX > minSwipeDistance) {
                    // Swipe right
                    prevSlide();
                    resetAuto();
                }
            }

            // Initialize slider
            if (slides.length) {
                showSlide(0);
                startSlideShow();
            }

            // Manufacturing slider
            const mSlides = document.querySelector('.m-slides');
            const mPrevBtn = document.getElementById('m-prevBtn');
            const mNextBtn = document.getElementById('m-nextBtn');
            let mCurrentSlide = 0;
            const mSlideCount = document.querySelectorAll('.m-slides img').length;
            
            if (mSlides && mPrevBtn && mNextBtn) {
                mPrevBtn.addEventListener('click', () => {
                    mCurrentSlide = (mCurrentSlide - 1 + mSlideCount) % mSlideCount;
                    updateManufacturingSlider();
                });
                
                mNextBtn.addEventListener('click', () => {
                    mCurrentSlide = (mCurrentSlide + 1) % mSlideCount;
                    updateManufacturingSlider();
                });
                
                function updateManufacturingSlider() {
                    mSlides.style.transform = `translateX(-${mCurrentSlide * 100}%)`;
                }
            }

            // Mobile menu toggle
            const menuBtn = document.getElementById('menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            
            if (menuBtn && mobileMenu) {
                menuBtn.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });
            }

            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        // Close mobile menu if open
                        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                            mobileMenu.classList.add('hidden');
                        }
                        
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });