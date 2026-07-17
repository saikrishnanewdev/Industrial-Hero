// Initialize AOS
AOS.init({
  once: true,
  offset: 50,
  duration: 800,
});

// Sticky Header
const header = document.querySelector('.header');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    if(window.scrollY === 0) {
      header.classList.remove('scrolled');
    }
  }
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  const icon = mobileMenuBtn.querySelector('i');
  if (navMenu.classList.contains('active')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    navMenu.classList.remove('active'); // Close mobile menu if open
    mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      const headerOffset = 85;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  });
});
