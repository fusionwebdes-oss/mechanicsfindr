document.addEventListener('DOMContentLoaded', function() {
  // Mobile navigation
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      mobileNav.classList.toggle('active');
    });
  }

  // FAQ accordions
  document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const item = this.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(function(openItem) {
        openItem.classList.remove('active');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Postcode search
  const searchInput = document.querySelector('.search-input');
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function() {
      var postcode = searchInput.value.trim();
      if (postcode) {
        window.location.href = '/locations/' + encodeURIComponent(postcode.toLowerCase().replace(/\s+/g, '-')) + '.html';
      }
    });
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') searchBtn.click();
    });
  }

  // Back to top
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Cookie consent
  var cookieBanner = document.querySelector('.cookie-banner');
  if (cookieBanner && !localStorage.getItem('cookiesAccepted')) {
    cookieBanner.classList.add('active');
  }
  document.querySelectorAll('.cookie-accept').forEach(function(btn) {
    btn.addEventListener('click', function() {
      localStorage.setItem('cookiesAccepted', 'true');
      cookieBanner.classList.remove('active');
    });
  });
  document.querySelectorAll('.cookie-decline').forEach(function(btn) {
    btn.addEventListener('click', function() {
      cookieBanner.classList.remove('active');
    });
  });

  // Contact form handling
  var contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var submitBtn = this.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      setTimeout(function() {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = '#0d904f';
        contactForm.reset();
        setTimeout(function() {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  // Enquiry form handling
  var enquiryForm = document.querySelector('#enquiry-form');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var submitBtn = this.querySelector('button[type="submit"]');
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      setTimeout(function() {
        submitBtn.textContent = 'Enquiry Sent!';
        submitBtn.style.background = '#0d904f';
        enquiryForm.reset();
        setTimeout(function() {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  // Service filter on homepage
  var serviceFilter = document.querySelector('#service-filter');
  if (serviceFilter) {
    serviceFilter.addEventListener('change', function() {
      var val = this.value.toLowerCase();
      document.querySelectorAll('.service-card').forEach(function(card) {
        var name = card.getAttribute('data-service') || card.textContent.toLowerCase();
        card.style.display = (!val || name.indexOf(val) !== -1) ? '' : 'none';
      });
    });
  }
});
