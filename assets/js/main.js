/**
* Template Name: Nexa
* Template URL: https://bootstrapmade.com/nexa-bootstrap-agency-template/
* Updated: Aug 19 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-expanded', document.querySelector('body').classList.contains('mobile-nav-active') ? 'true' : 'false');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.setAttribute('aria-expanded', 'false');
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
    mobileNavToggleBtn.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        mobileNavToogle();
      }
    });
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  const currentYear = document.querySelector('#current-year');
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    const showHeroVideo = () => heroVideo.classList.add('is-ready');

    if (heroVideo.readyState >= 3) {
      showHeroVideo();
    } else {
      heroVideo.addEventListener('canplay', showHeroVideo, { once: true });
    }
  }

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const formAlert = contactForm.querySelector('#contact-form-alert');
    const alertIcon = formAlert.querySelector('.contact-form-alert-icon');
    const alertMessage = formAlert.querySelector('.contact-form-alert-message');

    const showFormAlert = (type, message) => {
      const isSuccess = type === 'success';
      formAlert.classList.remove('d-none', 'alert-success', 'alert-danger');
      formAlert.classList.add(isSuccess ? 'alert-success' : 'alert-danger');
      alertIcon.className = `bi contact-form-alert-icon ${isSuccess ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'}`;
      alertMessage.textContent = message;
      formAlert.focus({ preventScroll: true });
    };

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      formAlert.classList.add('d-none');
      submitButton.disabled = true;
      submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Enviando mensaje';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: {
            Accept: 'application/json'
          }
        });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'No fue posible enviar tu mensaje.');
        }

        showFormAlert('success', '¡Gracias por escribirnos! Hemos recibido tu mensaje y nos pondremos en contacto contigo a la brevedad.');
        contactForm.reset();
        if (window.hcaptcha) {
          window.hcaptcha.reset();
        }
      } catch (error) {
        showFormAlert('error', error.message || 'No hemos podido enviar tu mensaje. Por favor, inténtalo nuevamente.');
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Enviar mensaje <i class="bi bi-send-fill ms-2"></i>';
      }
    });
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle, .faq-item .faq-header').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Services internal navigation scrollspy
   */
  const serviceJumpNav = document.querySelector('.service-jump-nav');

  if (serviceJumpNav) {
    const serviceJumpLinks = serviceJumpNav.querySelectorAll('a[href^="#"]');
    const serviceSections = Array.from(serviceJumpLinks)
      .map(link => document.querySelector(link.hash))
      .filter(Boolean);
    let activeServiceId = '';
    let serviceSpyTicking = false;

    const updateServiceJumpNav = () => {
      const headerHeight = document.querySelector('#header')?.offsetHeight || 0;
      const markerPosition = window.scrollY + headerHeight + serviceJumpNav.offsetHeight + 40;
      const activeSection = serviceSections.find(section =>
        markerPosition >= section.offsetTop &&
        markerPosition < section.offsetTop + section.offsetHeight
      );
      const nextActiveId = activeSection?.id || '';

      if (nextActiveId !== activeServiceId) {
        serviceJumpLinks.forEach(link => {
          const isActive = link.hash === `#${nextActiveId}`;
          link.classList.toggle('active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
        activeServiceId = nextActiveId;
      }

      serviceSpyTicking = false;
    };

    const requestServiceJumpUpdate = () => {
      if (!serviceSpyTicking) {
        window.requestAnimationFrame(updateServiceJumpNav);
        serviceSpyTicking = true;
      }
    };

    window.addEventListener('load', updateServiceJumpNav);
    window.addEventListener('hashchange', updateServiceJumpNav);
    document.addEventListener('scroll', requestServiceJumpUpdate, { passive: true });
  }

})();
