// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Hamburger menu functionality
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navMenu = document.getElementById('navMenu');
    
    hamburgerMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburgerMenu.contains(e.target) && !navMenu.contains(e.target)) {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Tab switching functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.insurance-form');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get the tab data attribute
            const tabType = this.getAttribute('data-tab');
            
            // Update form based on tab selection
            updateFormForTab(tabType);
        });
    });
    
    // Function to update form based on selected tab
    function updateFormForTab(tabType) {
        const form = document.querySelector('.insurance-form');
        const formGroups = form.querySelectorAll('.form-group');
        
        if (tabType === 'new') {
            // New insurance form
            formGroups[0].querySelector('label').textContent = 'رقم المركبة';
            formGroups[0].querySelector('input').placeholder = 'أدخل رقم المركبة';
            
            formGroups[1].querySelector('label').textContent = 'مكان التأمين';
            formGroups[1].querySelector('select').innerHTML = `
                <option>اختر المكان</option>
                <option>الرياض</option>
                <option>جدة</option>
                <option>الدمام</option>
            `;
            
            formGroups[2].querySelector('label').textContent = 'تاريخ بداية التأمين';
            formGroups[2].querySelector('input').type = 'date';
            
            formGroups[3].querySelector('label').textContent = 'تاريخ انتهاء التأمين';
            formGroups[3].querySelector('input').type = 'date';
            
            form.querySelector('.btn-primary').textContent = 'احجز الآن';
        } else if (tabType === 'transfer') {
            // Transfer ownership form
            formGroups[0].querySelector('label').textContent = 'رقم المركبة الحالي';
            formGroups[0].querySelector('input').placeholder = 'أدخل رقم المركبة الحالي';
            
            formGroups[1].querySelector('label').textContent = 'رقم المركبة الجديد';
            formGroups[1].querySelector('select').outerHTML = '<input type="text" placeholder="أدخل رقم المركبة الجديد">';
            
            formGroups[2].querySelector('label').textContent = 'تاريخ نقل الملكية';
            formGroups[2].querySelector('input').type = 'date';
            
            formGroups[3].querySelector('label').textContent = 'نوع النقل';
            formGroups[3].querySelector('input').outerHTML = `
                <select>
                    <option>اختر نوع النقل</option>
                    <option>بيع</option>
                    <option>هدية</option>
                    <option>ميراث</option>
                </select>
            `;
            
            form.querySelector('.btn-primary').textContent = 'نقل الملكية';
        }
    }
    
    // Form submission handling
    const insuranceForm = document.querySelector('.insurance-form');
    if (insuranceForm) {
        insuranceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formInputs = this.querySelectorAll('input, select');
            
            // Validate form
            let isValid = true;
            formInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                    input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
                } else {
                    input.style.borderColor = '#d1d5db';
                    input.style.boxShadow = 'none';
                }
            });
            
            if (isValid) {
                // Show success message
                showNotification('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.', 'success');
                
                // Reset form
                this.reset();
            } else {
                showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
            }
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
                showNotification('تم الاشتراك في النشرة الإخبارية بنجاح!', 'success');
                emailInput.value = '';
            } else {
                showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
            }
        });
    }
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Enhanced notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                </div>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            left: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateY(-100px);
            transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(10px);
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateY(-100px)';
            setTimeout(() => notification.remove(), 400);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateY(-100px)';
                setTimeout(() => notification.remove(), 400);
            }
        }, 5000);
    }
    
    // Smooth scrolling for navigation links
    const allNavLinks = document.querySelectorAll('.nav-link');
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Enhanced header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Add transition to header
    header.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Enhanced Intersection Observer for animations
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
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-item, .step-item, .partner-logo-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Enhanced CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .feature-item,
        .step-item,
        .partner-logo-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .feature-item.animate-in,
        .step-item.animate-in,
        .partner-logo-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .notification-icon {
            font-size: 20px;
            opacity: 0.9;
        }
        
        .notification-message {
            flex: 1;
            font-weight: 500;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            opacity: 0.8;
            transition: opacity 0.3s;
        }
        
        .notification-close:hover {
            opacity: 1;
        }
        
        /* Enhanced form focus effects */
        .form-group.focused label {
            color: #3b82f6;
            transform: translateY(-2px);
        }
        
        .form-group label {
            transition: color 0.3s ease, transform 0.3s ease;
        }
        
        /* Loading state for buttons */
        .btn-primary.loading {
            opacity: 0.7;
            pointer-events: none;
            position: relative;
        }
        
        .btn-primary.loading::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255,255,255,0.3);
            border-top: 2px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // App store button clicks
    const storeButtons = document.querySelectorAll('.store-btn');
    storeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const storeName = this.querySelector('img').alt;
            showNotification(`سيتم توجيهك إلى ${storeName} قريباً`, 'info');
        });
    });
    
    // Social media link clicks
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split('fa-')[1];
            showNotification(`سيتم توجيهك إلى ${platform} قريباً`, 'info');
        });
    });
    
    // Phone number click to call
    const phoneNumbers = document.querySelectorAll('.nav-menu .phone-number, .contact-info p');
    phoneNumbers.forEach(element => {
        element.addEventListener('click', function() {
            const phoneNumber = '8001210000';
            if (navigator.userAgent.match(/iPhone|iPad|iPod|Android/i)) {
                window.location.href = `tel:${phoneNumber}`;
            } else {
                showNotification(`رقم الهاتف: ${phoneNumber}`, 'info');
            }
        });
    });
    
    // Email click to compose
    const emailElements = document.querySelectorAll('.contact-info p');
    emailElements.forEach(element => {
        if (element.textContent.includes('@')) {
            element.addEventListener('click', function() {
                const email = 'support@ezinsurance.com.sa';
                if (navigator.userAgent.match(/iPhone|iPad|iPod|Android/i)) {
                    window.location.href = `mailto:${email}`;
                } else {
                    showNotification(`البريد الإلكتروني: ${email}`, 'info');
                }
            });
        }
    });
    
    // Enhanced loading state to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-subscribe');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit') {
                this.classList.add('loading');
                
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 2000);
            }
        });
    });
    
    // Enhanced form input focus effects
    const formInputs = document.querySelectorAll('input, select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    console.log('EZ Insurance website loaded successfully with enhanced features!');
});
