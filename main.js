// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Set current year in footer
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  
  if (navToggle && navList) {
    navToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      navList.classList.toggle('show');
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Close mobile menu if open
        if (navList && navList.classList.contains('show')) {
          navToggle.click();
        }
        
        // Smooth scroll to target
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Update URL without jumping
        history.pushState(null, null, targetId);
      }
    });
  });

  // Theme toggle functionality
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const currentTheme = localStorage.getItem('theme') || 
                        (prefersDarkScheme.matches ? 'dark' : 'light');

    // Apply the saved theme
    if (currentTheme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
      themeToggle.textContent = '☀️';
      themeToggle.setAttribute('aria-pressed', 'true');
    }

    // Toggle between light and dark theme
    themeToggle.addEventListener('click', function() {
      const isDark = document.body.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        this.textContent = '🌙';
        this.setAttribute('aria-pressed', 'false');
      } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        this.textContent = '☀️';
        this.setAttribute('aria-pressed', 'true');
      }
    });
  }

  // Scroll to top button
  const scrollToTopBtn = document.querySelector('.scroll-to-top');
  if (scrollToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    });

    scrollToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Form validation and submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Reset previous errors
      const errorElements = document.querySelectorAll('.field-error');
      errorElements.forEach(el => el.textContent = '');
      
      // Get form data
      const formData = new FormData(this);
      const formStatus = document.getElementById('formStatus');
      let isValid = true;

      // Simple validation
      if (!formData.get('name')) {
        document.getElementById('nameError').textContent = 'Name is required';
        isValid = false;
      }
      
      if (!formData.get('email')) {
        document.getElementById('emailError').textContent = 'Email is required';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.get('email'))) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        isValid = false;
      }
      
      if (!formData.get('message')) {
        document.getElementById('messageError').textContent = 'Message is required';
        isValid = false;
      }

      if (isValid) {
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Simulate form submission (replace with actual AJAX call)
        setTimeout(() => {
          // Reset form
          this.reset();
          
          // Show success message
          formStatus.textContent = 'Thank you for your message! We will get back to you soon.';
          formStatus.style.color = '#10B981';
          formStatus.style.backgroundColor = '#D1FAE5';
          formStatus.style.padding = '12px';
          formStatus.style.borderRadius = '8px';
          formStatus.style.marginTop = '16px';
          formStatus.style.display = 'block';
          
          // Reset button
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
          
          // Hide success message after 5 seconds
          setTimeout(() => {
            formStatus.style.display = 'none';
          }, 5000);
        }, 1500);
      }
    });
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with reveal-on-scroll class
  document.querySelectorAll('.reveal-on-scroll').forEach(element => {
    observer.observe(element);
  });

  // Hide loading screen when everything is loaded
  window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading');
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
      // Remove from DOM after animation completes
      setTimeout(() => {
        loadingScreen.remove();
      }, 500);
    }
    
    // Start typing animation after page loads
    startTypingAnimation();
  });

  // Typing animation for hero subtitle
  function startTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;
    
    // The full text to type
    const textParts = [
      { type: 'text', content: 'The future of mobility is being redefined.' },
      { type: 'break' },
      { type: 'break' },
      { type: 'brand', content: 'AWA FUSION' },
      { type: 'text', content: ' develops advanced care solutions' },
      { type: 'break' },
      { type: 'text', content: 'for electric and hydrogen-driven technologies,' },
      { type: 'break' },
      { type: 'text', content: 'where performance, safety, and sustainability move together.' },
      { type: 'break' },
      { type: 'break' },
      { type: 'text', content: "We don't just protect innovation." },
      { type: 'break' },
      { type: 'text', content: 'We enable its full potential.' }
    ];
    
    // Clear and show the element
    typingElement.innerHTML = '';
    typingElement.style.opacity = '1';
    
    let partIndex = 0;
    
    function typeNext() {
      if (partIndex >= textParts.length) {
        // Add blinking cursor at the end
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        typingElement.appendChild(cursor);
        return;
      }
      
      const part = textParts[partIndex];
      
      if (part.type === 'break') {
        typingElement.appendChild(document.createElement('br'));
        partIndex++;
        setTimeout(typeNext, 100);
      } else if (part.type === 'brand') {
        // Create the brand highlight span
        const spanElement = document.createElement('span');
        spanElement.className = 'brand-highlight';
        typingElement.appendChild(spanElement);
        
        // Type the brand text character by character
        let charIndex = 0;
        function typeBrandChar() {
          if (charIndex < part.content.length) {
            spanElement.textContent += part.content[charIndex];
            charIndex++;
            setTimeout(typeBrandChar, 80);
          } else {
            partIndex++;
            setTimeout(typeNext, 150);
          }
        }
        typeBrandChar();
      } else if (part.type === 'text') {
        // Type regular text character by character
        let charIndex = 0;
        function typeChar() {
          if (charIndex < part.content.length) {
            typingElement.appendChild(document.createTextNode(part.content[charIndex]));
            charIndex++;
            setTimeout(typeChar, 50);
          } else {
            partIndex++;
            setTimeout(typeNext, 100);
          }
        }
        typeChar();
      }
    }
    
    // Start typing after a short delay
    setTimeout(() => {
      typeNext();
    }, 800);
  }

  // Newsletter form submission
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        // Show success message
        const successMsg = document.createElement('p');
        successMsg.textContent = 'Thank you for subscribing!';
        successMsg.style.color = '#10B981';
        successMsg.style.marginTop = '8px';
        this.appendChild(successMsg);
        
        // Reset form
        this.reset();
        
        // Remove success message after 3 seconds
        setTimeout(() => {
          successMsg.remove();
        }, 3000);
      }
    });
  }
});