document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initFAQAccordion();
    initProcessTabs();
    initSmoothScroll();
    initHeaderScroll();
});

function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            item.classList.toggle('active');
        });
    });
}

function initProcessTabs() {
    const tabs = document.querySelectorAll('.process-tab');
    const processContent = document.querySelector('.process-content');

    const processData = {
        'Raw Material': {
            title: 'High-Grade Raw Material Selection',
            description: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
            features: ['PE100 grade material', 'Optimal molecular weight distribution']
        },
        'Extrusion': {
            title: 'Advanced Extrusion Technology',
            description: 'State-of-the-art extrusion lines with precise temperature control ensure consistent material properties throughout the pipe.',
            features: ['Single screw extruders', 'Multi-layer co-extrusion capability']
        },
        'Cooling': {
            title: 'Controlled Cooling Process',
            description: 'Gradual cooling in vacuum tanks prevents internal stress and ensures dimensional stability of the finished pipe.',
            features: ['Vacuum calibration tanks', 'Spray cooling systems']
        },
        'Sizing': {
            title: 'Precision Sizing & Calibration',
            description: 'Advanced sizing sleeves and calibration tools ensure exact outer diameter and wall thickness specifications.',
            features: ['Vacuum sizing technology', 'Real-time diameter monitoring']
        },
        'Quality Control': {
            title: 'Rigorous Quality Testing',
            description: 'Comprehensive testing at every stage ensures all pipes meet international standards and customer specifications.',
            features: ['Hydrostatic pressure testing', 'Dimensional accuracy checks']
        },
        'Marking': {
            title: 'Permanent Laser Marking',
            description: 'High-contrast laser marking ensures traceability and compliance with industry standards for identification.',
            features: ['Batch number tracking', 'Manufacturing date marking']
        },
        'Cutting': {
            title: 'Precision Cutting Systems',
            description: 'Automated cutting systems deliver clean, square cuts at specified lengths with minimal waste.',
            features: ['Planetary cutting machines', 'Length accuracy ±1mm']
        },
        'Packaging': {
            title: 'Protective Packaging Solutions',
            description: 'Careful packaging ensures pipes arrive at the job site in perfect condition, ready for installation.',
            features: ['UV-resistant wrapping', 'Custom labeling options']
        }
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            
            this.classList.add('active');

            const tabName = this.textContent.trim();
            const data = processData[tabName];

            if (data && processContent) {
                const infoSection = processContent.querySelector('.process-info');
                if (infoSection) {
                    infoSection.innerHTML = `
                        <h3>${data.title}</h3>
                        <p>${data.description}</p>
                        <ul class="process-features">
                            ${data.features.map(feature => `
                                <li><span class="bullet"></span>${feature}</li>
                            `).join('')}
                        </ul>
                    `;
                }
            }
        });
    });
}

function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 10) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });
}

const productImages = [
    './images/hero.png',
    'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600&h=500&fit=crop',
    'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=500&fit=crop',
    'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&h=500&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=500&fit=crop',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=500&fit=crop'
];

let currentImageIndex = 0;

function initProductCarousel() {
    const prevBtn = document.querySelector('.product-images .carousel-prev');
    const nextBtn = document.querySelector('.product-images .carousel-next');
    const mainImage = document.querySelector('.main-image img');
    const thumbnails = document.querySelectorAll('.thumbnail');

    if (prevBtn && nextBtn && mainImage) {
        prevBtn.addEventListener('click', function() {
            currentImageIndex = (currentImageIndex - 1 + productImages.length) % productImages.length;
            updateProductImage(mainImage, thumbnails);
        });

        nextBtn.addEventListener('click', function() {
            currentImageIndex = (currentImageIndex + 1) % productImages.length;
            updateProductImage(mainImage, thumbnails);
        });

        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', function() {
                currentImageIndex = index;
                updateProductImage(mainImage, thumbnails);
            });
        });
    }
}

function updateProductImage(mainImage, thumbnails) {
    mainImage.style.opacity = '0.7';
    
    setTimeout(() => {
        mainImage.src = productImages[currentImageIndex];
        mainImage.style.opacity = '1';
    }, 150);

    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentImageIndex);
    });
}

document.addEventListener('DOMContentLoaded', initProductCarousel);

function initApplicationsCarousel() {
    const prevBtn = document.querySelector('.applications-section .carousel-prev');
    const nextBtn = document.querySelector('.applications-section .carousel-next');
    const carousel = document.querySelector('.applications-carousel');

    if (prevBtn && nextBtn && carousel) {
        let scrollAmount = 0;
        const cardWidth = carousel.querySelector('.application-card').offsetWidth + 20; // Including gap

        prevBtn.addEventListener('click', function() {
            scrollAmount = Math.max(0, scrollAmount - cardWidth);
            carousel.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', function() {
            scrollAmount = Math.min(carousel.scrollWidth - carousel.clientWidth, scrollAmount + cardWidth);
            carousel.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', initApplicationsCarousel);

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    const catalogueForm = document.querySelector('.catalogue-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#EF4444';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                showNotification('Thank you! Your request has been submitted successfully.', 'success');
                this.reset();
            } else {
                showNotification('Please fill in all required fields.', 'error');
            }
        });
    }

    if (catalogueForm) {
        catalogueForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() && isValidEmail(emailInput.value)) {
                showNotification('Catalogue will be sent to your email shortly!', 'success');
                this.reset();
            } else {
                emailInput.style.borderColor = '#EF4444';
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 16px 20px;
        background-color: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#4F46E5'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.remove();
    });

    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .application-card, .testimonial-card, .portfolio-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const datasheetModal = document.getElementById('datasheetModal');
    const quoteModal = document.getElementById('quoteModal');
    const downloadDatasheetBtn = document.getElementById('downloadDatasheetBtn');
    const requestQuoteBtn = document.getElementById('requestQuoteBtn');
    const closeButtons = document.querySelectorAll('.modal-close');

    if (downloadDatasheetBtn && datasheetModal) {
        downloadDatasheetBtn.addEventListener('click', function() {
            datasheetModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (requestQuoteBtn && quoteModal) {
        requestQuoteBtn.addEventListener('click', function() {
            quoteModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });

    const datasheetForm = document.getElementById('datasheetForm');
    if (datasheetForm) {
        datasheetForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput.value.trim() && isValidEmail(emailInput.value)) {
                showNotification('Thank you! The catalogue will be emailed to you shortly.', 'success');
                datasheetModal.classList.remove('active');
                document.body.style.overflow = '';
                this.reset();
            } else {
                emailInput.style.borderColor = '#EF4444';
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }

    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input');
            let isValid = true;

            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#EF4444';
                } else {
                    input.style.borderColor = '';
                }
            });

            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && emailInput.value && !isValidEmail(emailInput.value)) {
                isValid = false;
                emailInput.style.borderColor = '#EF4444';
            }

            if (isValid) {
                showNotification('Thank you! We will call you back shortly.', 'success');
                quoteModal.classList.remove('active');
                document.body.style.overflow = '';
                this.reset();
            } else {
                showNotification('Please fill in all required fields correctly.', 'error');
            }
        });
    }
});
