
// Update footer year
document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = new Date().getFullYear();
});

// Mobile navigation
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('hidden');
    });
}

// Automatically select package from Services page
const packageSelect = document.getElementById('packageSelect');

if (packageSelect) {
    const params = new URLSearchParams(window.location.search);
    const selectedPackage = params.get('package');

    if (selectedPackage) {
        const option = [...packageSelect.options].find(
            item => item.text.toLowerCase() === selectedPackage.toLowerCase()
        );

        if (option) {
            packageSelect.value = option.value;
        }
    }
}

// Contact form demo
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const formMessage = document.getElementById('formMessage');

        formMessage.textContent =
            'Thank you! Your enquiry has been submitted in demo mode.';

        contactForm.reset();
    });
}
