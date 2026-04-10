// script.js - BtBuilds Agency Interaction Engine

document.addEventListener('DOMContentLoaded', () => {
  // 1. Branded Console Greeting
  console.log('%c🚀 BtBuilds Deployment Successful!', 'color: #a855f7; font-weight: bold; font-size: 14px;');

  const navbar = document.querySelector('nav');
  const sections = document.querySelectorAll('section');
  let lastScroll = 0;

  // 2. Smart Navbar & Scroll Logic
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Background blur/solid effect on scroll
    if (currentScroll > 50) {
      navbar.classList.add('bg-zinc-900', 'shadow-xl');
      navbar.classList.remove('bg-zinc-900/80');
    } else {
      navbar.classList.remove('bg-zinc-900', 'shadow-xl');
      navbar.classList.add('bg-zinc-900/80');
    }

    // Auto-hide navbar on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 100) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;

    // 3. Scroll Reveal Logic (Fade in elements as they appear)
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const triggerPoint = window.innerHeight * 0.8;

      if (sectionTop < triggerPoint) {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }
    });
  });

  // 4. Smooth Scrolling for Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Adjust for navbar height
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. WhatsApp Click Logger (For your internal analytics)
  const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');
  whatsappButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('%cLead conversion: WhatsApp button clicked!', 'color: #10b981; font-weight: bold;');
    });
  });

  // 6. Initialize Sections for Reveal
  sections.forEach(section => {
    section.style.opacity = '0.3'; // Start slightly faded
    section.style.transform = 'translateY(20px)'; // Start slightly lower
    section.style.transition = 'all 0.6s ease-out';
  });
});
