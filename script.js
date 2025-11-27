// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Tours Filter
    initializeToursFilter();
    
    // Contact Form Validation
    initializeContactForm();
    
    // Booking Form Validation
    initializeBookingForm();
    
    // Achievement Stats Animation
    animateStats();
    
    // Smooth Scroll
    initializeSmoothScroll();
    initializeMaps();
    setupAddressClickHandlers();
});

// Tours Filter Functionality
function initializeToursFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const tourCards = document.querySelectorAll('.tour-card');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            tourCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Contact Form Validation
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const privacyCheckbox = document.getElementById('privacy');
    
    // Phone input mask
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 1) {
                    value = '+7 (' + value;
                } else if (value.length <= 4) {
                    value = '+7 (' + value.substring(1);
                } else if (value.length <= 7) {
                    value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4);
                } else if (value.length <= 9) {
                    value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7);
                } else {
                    value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
                }
            }
            e.target.value = value;
        });
    }
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate name
        if (nameInput && nameInput.value.trim().length < 2) {
            showError(nameInput, 'Имя должно содержать минимум 2 символа');
            isValid = false;
        } else if (nameInput) {
            clearError(nameInput);
        }
        
        // Validate email
        if (emailInput && !isValidEmail(emailInput.value)) {
            showError(emailInput, 'Введите корректный email');
            isValid = false;
        } else if (emailInput) {
            clearError(emailInput);
        }
        
        // Validate phone
        if (phoneInput && phoneInput.value.replace(/\D/g, '').length < 11) {
            showError(phoneInput, 'Введите корректный номер телефона');
            isValid = false;
        } else if (phoneInput) {
            clearError(phoneInput);
        }
        
        // Validate privacy checkbox
        if (privacyCheckbox && !privacyCheckbox.checked) {
            showError(privacyCheckbox, 'Необходимо согласие с политикой конфиденциальности');
            isValid = false;
        } else if (privacyCheckbox) {
            clearError(privacyCheckbox);
        }
        
        if (isValid) {
            // Show success message
            showSuccessMessage();
            contactForm.reset();
        }
    });
}

// Booking Form Validation
function initializeBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (!bookingForm) return;
    
    const bookingNameInput = document.getElementById('booking-name');
    const bookingEmailInput = document.getElementById('booking-email');
    const bookingPhoneInput = document.getElementById('booking-phone');
    
    // Phone input mask for booking form
    if (bookingPhoneInput) {
        bookingPhoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 1) {
                    value = '+7 (' + value;
                } else if (value.length <= 4) {
                    value = '+7 (' + value.substring(1);
                } else if (value.length <= 7) {
                    value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4);
                } else if (value.length <= 9) {
                    value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7);
                } else {
                    value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
                }
            }
            e.target.value = value;
        });
    }
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate name
        if (bookingNameInput && bookingNameInput.value.trim().length < 2) {
            showError(bookingNameInput, 'Имя должно содержать минимум 2 символа');
            isValid = false;
        } else if (bookingNameInput) {
            clearError(bookingNameInput);
        }
        
        // Validate email
        if (bookingEmailInput && !isValidEmail(bookingEmailInput.value)) {
            showError(bookingEmailInput, 'Введите корректный email');
            isValid = false;
        } else if (bookingEmailInput) {
            clearError(bookingEmailInput);
        }
        
        // Validate phone
        if (bookingPhoneInput && bookingPhoneInput.value.replace(/\D/g, '').length < 11) {
            showError(bookingPhoneInput, 'Введите корректный номер телефона');
            isValid = false;
        } else if (bookingPhoneInput) {
            clearError(bookingPhoneInput);
        }
        
        if (isValid) {
            // Close modal and show success
            closeBookingModal();
            setTimeout(() => {
                showSuccessMessage();
            }, 300);
            bookingForm.reset();
        }
    });
}

// Form Validation Helper Functions
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorElement = formGroup.querySelector('.form-error');
    
    input.classList.add('error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    const errorElement = formGroup.querySelector('.form-error');
    
    input.classList.remove('error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Modal Functions
function openBookingModal(tourName) {
    const modal = document.getElementById('bookingModal');
    const tourNameInput = document.getElementById('tour-name');
    
    if (modal && tourNameInput) {
        tourNameInput.value = tourName;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Success Message
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('bookingModal');
    if (modal && e.target === modal) {
        closeBookingModal();
    }
});

// Achievement Stats Animation
function animateStats() {
    const stats = document.querySelectorAll('.achievement-stat__number');
    
    if (stats.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Smooth Scroll
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll to top button (optional enhancement)
window.addEventListener('scroll', function() {
    const scrollBtn = document.querySelector('.scroll-to-top');
    if (scrollBtn) {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }
});
function initializeMaps() {
    // Основная карта на странице контактов
    const mapElement = document.getElementById('map');
    if (mapElement) {
        initMap('map', 55.757991, 37.614573, 16);
    }
    
    // Полноэкранная карта
    const fullscreenMapElement = document.getElementById('fullscreenMap');
    if (fullscreenMapElement) {
        initMap('fullscreenMap', 55.757991, 37.614573, 17);
    }
}

function initMap(elementId, lat, lng, zoom) {
    const mapElement = document.getElementById(elementId);
    if (!mapElement) return;
    
    // Создаем карту используя Leaflet.js (бесплатная библиотека)
    const map = L.map(elementId).setView([lat, lng], zoom);
    
    // Добавляем слой карты (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Добавляем маркер
    const marker = L.marker([lat, lng]).addTo(map);
    marker.bindPopup(`
        <strong>Wanderlust Travel</strong><br>
        Москва, ул. Тверская, д. 1<br>
        Офис 501<br>
        📞 +7 (495) 123-45-67
    `).openPopup();
    
    // Сохраняем ссылку на карту в элементе
    mapElement._map = map;
}

function setupAddressClickHandlers() {
    // Находим все элементы с адресом
    const addressElements = document.querySelectorAll('.footer__contacts li:last-child');
    
    addressElements.forEach(element => {
        element.style.cursor = 'pointer';
        element.addEventListener('click', function() {
            openMapFullscreen();
        });
    });
    
    // Также добавим обработчик для адреса в контактах
    const contactAddress = document.querySelector('.contact-card__text');
    if (contactAddress && contactAddress.textContent.includes('Тверская')) {
        contactAddress.style.cursor = 'pointer';
        contactAddress.addEventListener('click', function() {
            openMapFullscreen();
        });
    }
}

function openMapFullscreen() {
    const modal = document.getElementById('mapModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Переинициализируем карту при открытии модального окна
        setTimeout(() => {
            const fullscreenMap = document.getElementById('fullscreenMap');
            if (fullscreenMap && !fullscreenMap._map) {
                initMap('fullscreenMap', 55.757991, 37.614573, 17);
            } else if (fullscreenMap && fullscreenMap._map) {
                fullscreenMap._map.invalidateSize();
            }
        }, 100);
    }
}

function closeMapModal() {
    const modal = document.getElementById('mapModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Закрытие модального окна карты при клике вне его
window.addEventListener('click', function(e) {
    const modal = document.getElementById('mapModal');
    if (modal && e.target === modal) {
        closeMapModal();
    }
});