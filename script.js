/**
 * Portfolio Script - Simple & Clean
 * All functionality in one file
 */

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {

  // ===== TYPING EFFECT =====
  const typingElement = document.getElementById('typing-text');
  const roles = ['Full-Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Creative Thinker'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';

  function typeEffect() {
    const fullText = roles[roleIndex];
    
    if (isDeleting) {
      currentText = fullText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      currentText = fullText.substring(0, charIndex + 1);
      charIndex++;
    }
    
    typingElement.textContent = currentText;
    
    let delay = isDeleting ? 40 : 100;
    
    if (!isDeleting && charIndex === fullText.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }
    
    setTimeout(typeEffect, delay);
  }

  if (typingElement) {
    typeEffect();
  }

  // ===== DARK/LIGHT MODE =====
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const icon = themeToggle.querySelector('i');

  // Check saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
    icon.classList.replace('fa-moon', 'fa-sun');
  }

  themeToggle.addEventListener('click', function() {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    
    if (isLight) {
      icon.classList.replace('fa-moon', 'fa-sun');
      localStorage.setItem('theme', 'light');
    } else {
      icon.classList.replace('fa-sun', 'fa-moon');
      localStorage.setItem('theme', 'dark');
    }
  });

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thanks for your message! I\'ll get back to you soon. 🙌');
    this.reset();
  });

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== FADE-IN ANIMATION ON SCROLL =====
  const sections = document.querySelectorAll('section');
  
  function checkVisibility() {
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight - 100) {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }
    });
  }

  // Set initial state
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Check on load and scroll
  checkVisibility();
  window.addEventListener('scroll', checkVisibility);
  window.addEventListener('resize', checkVisibility);

  // ===== IMAGE ERROR HANDLING =====
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%231a1e26"/%3E%3Ctext x="100" y="110" font-size="60" text-anchor="middle" fill="%233b82f6"%3E📷%3C/text%3E%3C/svg%3E';
    });
  });

  console.log('🚀 Portfolio loaded successfully!');
});