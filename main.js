if (typeof window === 'undefined' || typeof document === 'undefined') {
    // هذا الملف مخصص للتشغيل داخل المتصفح فقط
    process && process.exit ? process.exit(0) : null;
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    if (hamburger) hamburger.classList.remove('active');
    if (navMenu) navMenu.classList.remove('active');
}));

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.classList.contains('visa-modal-trigger')) {
            return;
        }
        const href = this.getAttribute('href');
        if (!href || href === '#') {
            e.preventDefault();
            return;
        }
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

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Hero background image rotation
const heroImages = [
    'images/background/background_1.jpg',
    'images/background/background_2.webp',
    'images/background/background_3.jpg',
    'images/background/background_4.jpg',
    'images/background/background_6(ss).jpg',
    'images/background/background_7.jpg',
    'images/background/lastbackground.webp'
];

let currentImageIndex = 0;
const heroBgImg = document.querySelector('.hero-bg-img');

function changeHeroBackground() {
    if (!heroBgImg) return;
    currentImageIndex = (currentImageIndex + 1) % heroImages.length;
    heroBgImg.style.opacity = '0';

    setTimeout(() => {
        heroBgImg.src = heroImages[currentImageIndex];
        heroBgImg.style.opacity = '1';
    }, 500);
}

// Change background every 5 seconds
if (heroBgImg) {
    setInterval(changeHeroBackground, 5000);
}

// Service buttons functionality
const serviceButtons = document.querySelectorAll('.service-btn');

serviceButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const buttonText = button.textContent.trim();

        if (buttonText.includes('طيران')) {
            window.location.href = 'flight-booking.html';
        } else if (buttonText.includes('فنادق')) {
            document.querySelector('.hotels-section').scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// الصفحة الرئيسية: نموذج البحث عن رحلة → واتساب
const homeFlightForm = document.getElementById('home-flight-search-form');
const WHATSAPP_HOME_FLIGHT = '201515144353';

function formatDateDMY(iso) {
    if (!iso) return '';
    const p = iso.split('-');
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}

if (homeFlightForm) {
    homeFlightForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!homeFlightForm.checkValidity()) {
            homeFlightForm.reportValidity();
            return;
        }

        const from = document.getElementById('hf-from').value.trim();
        const to = document.getElementById('hf-to').value.trim();
        const depart = document.getElementById('hf-depart').value;
        const ret = document.getElementById('hf-return').value;
        const passSel = document.getElementById('hf-passengers');
        const passengersLabel = passSel.options[passSel.selectedIndex].text;

        if (ret && depart && ret < depart) {
            showNotification('تاريخ العودة يجب أن يكون بعد أو يساوي تاريخ المغادرة.', 'error');
            document.getElementById('hf-return').focus();
            return;
        }

        const lines = [
            'طلب بحث عن رحلة طيران — التمني (الصفحة الرئيسية)',
            '',
            'من: ' + from,
            'إلى: ' + to,
            'تاريخ المغادرة: ' + formatDateDMY(depart),
            'تاريخ العودة: ' + (ret ? formatDateDMY(ret) : 'غير محدد'),
            'عدد المسافرين: ' + passengersLabel
        ];
        const url = 'https://wa.me/' + WHATSAPP_HOME_FLIGHT + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Visa and service buttons functionality
const visaButtons = document.querySelectorAll('.visa-btn, .gov-btn');

visaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('سيتم توجيهك إلى صفحة الحجز قريباً!', 'info');
    });
});

// Hotel booking functionality
const hotelCards = document.querySelectorAll('.hotel-card');

hotelCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
            const hotelName = card.querySelector('h3').textContent;
            showNotification(`تم اختيار ${hotelName}. سيتم توجيهك إلى صفحة الحجز!`, 'success');
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .visa-card, .gov-card, .hotel-card, .payment-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '#28a745';
        }
    });

    return isValid;
}

// Add form validation to search form
const formInputs = document.querySelectorAll('.search-form input, .search-form select');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim()) {
            input.style.borderColor = '#28a745';
        } else {
            input.style.borderColor = '#dc3545';
        }
    });
});

// Payment method cards interaction
const paymentCards = document.querySelectorAll('.payment-card');

paymentCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove active class from all cards
        paymentCards.forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        card.classList.add('active');

        const paymentMethod = card.querySelector('h3').textContent;
        showNotification(`تم اختيار ${paymentMethod} كطريقة دفع`, 'success');
    });
});

// Add active state styles for payment cards
const paymentStyles = document.createElement('style');
paymentStyles.textContent = `
    .payment-card.active {
        transform: translateY(-10px) scale(1.05);
        box-shadow: 0 15px 40px rgba(44, 90, 160, 0.3);
        border: 2px solid #2c5aa0;
    }
`;
document.head.appendChild(paymentStyles);

// Image loading and display fixes
const images = document.querySelectorAll('img');

// Force all images to display
images.forEach(img => {
    // Ensure image is visible
    img.style.display = 'block';
    img.style.opacity = '1';

    // Add error handling
    img.onerror = function () {
        console.log('Image failed to load:', this.src);
        // Keep the fallback background visible
        this.style.background = '#f8f9fa';
        this.style.color = '#666';
    };

    // Add load handler
    img.onload = function () {
        this.style.opacity = '1';
        this.style.display = 'block';
    };

    // Ensure immediate visibility
    img.style.visibility = 'visible';
    img.style.display = 'block';
});

// Fix hero background image
const heroImg = document.querySelector('.hero-bg-img');
if (heroImg) {
    heroImg.style.display = 'block';
    heroImg.style.visibility = 'visible';
    heroImg.style.opacity = '1';
}

// Back to top button
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #2c5aa0;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 5px 15px rgba(44, 90, 160, 0.3);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
`;

document.body.appendChild(backToTopButton);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

// Back to top functionality
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effects for cards
document.querySelectorAll('.feature-card, .visa-card, .gov-card, .hotel-card, .payment-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('التمني - موقع خدمات السفر والسياحة');
    console.log('تم تحميل الموقع بنجاح!');

    // Force all images to be visible
    setTimeout(() => {
        const allImages = document.querySelectorAll('img');
        allImages.forEach(img => {
            img.style.display = 'block';
            img.style.visibility = 'visible';
            img.style.opacity = '1';
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
        });

        console.log(`تم إصلاح ${allImages.length} صورة`);
    }, 100);

    // Welcome message removed as requested
});