/* ==========================================================================
   GANGAI FARMS (गंगाई फार्म्स - संतुलित पशुआहार)
   Interactive Frontend Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
    
    // --------------------------------------------------------------------------
    // 1. Mobile Menu Drawer Toggle
    // --------------------------------------------------------------------------
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMobileMenu() {
        mobileDrawer.classList.add('active');
        drawerBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileDrawer.classList.remove('active');
        drawerBackdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileMenu);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMobileMenu);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // --------------------------------------------------------------------------
    // 2. Navbar Scroll Shadow & Active Link Highlight
    // --------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

    window.addEventListener('scroll', function () {
        // Sticky Header shadow
        if (window.scrollY > 40) {
            navbar.style.boxShadow = '0 6px 25px rgba(0, 0, 0, 0.12)';
        } else {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06)';
        }

        // Section Active Navigation Link Highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        // Back to top button visibility
        const backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    // Back to top click event
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --------------------------------------------------------------------------
    // 3. Product Category Filtering
    // --------------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.product-filters .filter-btn');
    const productCards = document.querySelectorAll('.products-grid .product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --------------------------------------------------------------------------
    // 4. Interactive Milk & Profit Calculator Widget
    // --------------------------------------------------------------------------
    const cattleSlider = document.getElementById('cattle-count');
    const milkSlider = document.getElementById('milk-per-cow');
    const cattleValSpan = document.getElementById('cattle-count-val');
    const milkValSpan = document.getElementById('milk-val');
    const extraMilkSpan = document.getElementById('extra-milk-val');
    const extraProfitSpan = document.getElementById('extra-profit-val');

    function calculateProfit() {
        if (!cattleSlider || !milkSlider) return;

        const cattleCount = parseInt(cattleSlider.value);
        const milkPerCow = parseFloat(milkSlider.value);

        // Update displays
        cattleValSpan.textContent = cattleCount;
        milkValSpan.textContent = milkPerCow;

        // Gangai Farms feed yield increase calculation: ~10% milk increase + Fat premium boost
        const extraDailyMilk = (cattleCount * milkPerCow * 0.10).toFixed(1);
        
        // Approx ₹40 per liter milk rate + fat bonus
        const extraMonthlyIncome = Math.round(extraDailyMilk * 30 * 42);

        // Render results
        extraMilkSpan.textContent = `+${extraDailyMilk} Liters / दिवस`;
        extraProfitSpan.textContent = `₹ ${extraMonthlyIncome.toLocaleString('en-IN')} / महिना`;
    }

    if (cattleSlider && milkSlider) {
        cattleSlider.addEventListener('input', calculateProfit);
        milkSlider.addEventListener('input', calculateProfit);
        calculateProfit(); // Initial calculation
    }

    // --------------------------------------------------------------------------
    // 5. Feedback Form Validation & Modal Popup
    // --------------------------------------------------------------------------
    const feedbackForm = document.getElementById('feedbackForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const emailInput = document.getElementById('email');
            const msgInput = document.getElementById('feedbackMsg');

            const nameError = document.getElementById('nameError');
            const phoneError = document.getElementById('phoneError');
            const emailError = document.getElementById('emailError');
            const feedbackError = document.getElementById('feedbackError');

            let isValid = true;

            // Reset errors
            nameError.textContent = '';
            phoneError.textContent = '';
            emailError.textContent = '';
            feedbackError.textContent = '';

            // Name validation
            if (nameInput.value.trim().length < 3) {
                nameError.textContent = 'कृपया तुमचे पूर्ण नाव प्रविष्ट करा (कमीत कमी ३ अक्षरे)';
                isValid = false;
            }

            // Phone validation (10 digits)
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                phoneError.textContent = 'कृपया १० अंकी वैध मोबाईल नंबर प्रविष्ट करा';
                isValid = false;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailError.textContent = 'कृपया वैध ईमेल पत्ता प्रविष्ट करा (उदा. name@domain.com)';
                isValid = false;
            }

            // Feedback Message validation
            if (msgInput.value.trim().length < 10) {
                feedbackError.textContent = 'अभिप्राय किंवा माहिती कमीत कमी १० अक्षरे असणे आवश्यक आहे';
                isValid = false;
            }

            // If valid, show success modal
            if (isValid) {
                if (successModal) successModal.classList.add('active');
                feedbackForm.reset();
            }
        });
    }

    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', function () {
            successModal.classList.remove('active');
        });

        successModal.addEventListener('click', function (e) {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    // --------------------------------------------------------------------------
    // 6. Stat Counter Animation
    // --------------------------------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimatedStats = false;

    function animateStats() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        const sectionTop = heroSection.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight && !hasAnimatedStats) {
            hasAnimatedStats = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                let current = 0;
                const increment = Math.ceil(target / 40);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target.toLocaleString('en-IN');
                        clearInterval(timer);
                    } else {
                        stat.textContent = current.toLocaleString('en-IN');
                    }
                }, 40);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Run check on load
});
