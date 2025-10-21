// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Get form values for better user experience
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const service = formData.get('service');
        
        // Show personalized success message
        alert(`Merhaba ${name}! ${service} hizmeti için talebiniz alınmıştır. En kısa sürede size dönüş yapacağız. Teşekkürler!`);
        
        // Reset form
        contactForm.reset();
    });
}

// CTA Button handler
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function() {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
            servicesSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.background = 'rgba(44, 62, 80, 0.95)';
    } else {
        header.style.background = '#2c3e50';
    }
    
    lastScroll = currentScroll;
});

// Simple animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add phone number click-to-call functionality
const phoneNumbers = document.querySelectorAll('a[href^="tel:"], .contact-item');
phoneNumbers.forEach(phone => {
    if (phone.textContent.includes('0850') || phone.textContent.includes('0532')) {
        phone.style.cursor = 'pointer';
        phone.addEventListener('click', function() {
            const phoneText = phone.textContent.match(/\d{4}\s?\d{3}\s?\d{2}\s?\d{2}/)?.[0];
            if (phoneText) {
                window.location.href = `tel:+90${phoneText.replace(/\s/g, '')}`;
            }
        });
    }
});

// Add WhatsApp integration
const whatsappButton = document.createElement('div');
whatsappButton.className = 'whatsapp-float';
whatsappButton.innerHTML = '📱 WhatsApp';
whatsappButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #25d366;
    color: white;
    padding: 12px 20px;
    border-radius: 25px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
    z-index: 1000;
    font-weight: bold;
    transition: all 0.3s ease;
`;

whatsappButton.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
});

whatsappButton.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

whatsappButton.addEventListener('click', function() {
    const message = 'Merhaba! Sarı Nakliyat hizmetleriniz hakkında bilgi almak istiyorum.';
    window.open(`https://wa.me/905321234567?text=${encodeURIComponent(message)}`, '_blank');
});

document.body.appendChild(whatsappButton);

console.log('Sarı Nakliyat website initialized successfully!');
