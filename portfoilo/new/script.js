(() => {
  "use strict";

  // ==============================
  // NAVIGATION MENU
  // ==============================

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuButton && nav) {

    menuButton.addEventListener('click', () => {

      const isOpen = nav.classList.toggle('open');

      menuButton.setAttribute('aria-expanded', isOpen);

    });

  }

  navLinks.forEach(link => {

    link.addEventListener('click', () => {

      nav?.classList.remove('open');

      menuButton?.setAttribute('aria-expanded', 'false');

    });

  });


  // ==============================
  // SCROLL REVEAL ANIMATION
  // ==============================

  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

        } else {

          entry.target.classList.remove('visible');

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(element => {

      element.classList.add('visible');

    });

  }


  // ==============================
  // TYPING ANIMATION
  // ==============================

  const words = [
    'Python',
    'Django',
    'Django REST Framework',
    'React.js',
    'JavaScript'
  ];

  const typedWord = document.querySelector('.typed-word');

  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeLoop() {

    if (!typedWord) return;

    const currentWord = words[wordIndex];

    typedWord.textContent = currentWord.substring(0, letterIndex);

    if (!deleting && letterIndex < currentWord.length) {

      letterIndex++;

      setTimeout(typeLoop, 90);

    } else if (!deleting && letterIndex === currentWord.length) {

      deleting = true;

      setTimeout(typeLoop, 1100);

    } else if (deleting && letterIndex > 0) {

      letterIndex--;

      setTimeout(typeLoop, 45);

    } else {

      deleting = false;

      wordIndex = (wordIndex + 1) % words.length;

      setTimeout(typeLoop, 250);

    }

  }

  typeLoop();


  // ==============================
  // SCROLL PROGRESS BAR
  // ==============================

  const progressBar = document.querySelector('.scroll-progress');

  function updateProgress() {

    if (!progressBar) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = `${progress}%`;

  }

  window.addEventListener('scroll', updateProgress, {
    passive: true
  });

  updateProgress();


  // ==============================
  // ACTIVE NAVIGATION LINK
  // ==============================

  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window) {

    const sectionObserver = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navLinks.forEach(link => {

            const isActive =
              link.getAttribute('href') === `#${entry.target.id}`;

            link.classList.toggle('active', isActive);

          });

        }

      });

    }, {
      rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => {

      sectionObserver.observe(section);

    });

  }


  // ==============================
  // DYNAMIC FOOTER YEAR
  // ==============================

  const yearElement = document.getElementById('year');

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }


  // ==============================
  // HERO PHOTO COLOUR TOGGLE
  // ==============================

  const heroPhoto = document.querySelector('.hero-photo');

  if (heroPhoto) {

    function toggleHeroPhoto() {

      const showOriginal =
        heroPhoto.classList.toggle('show-original');

      heroPhoto.setAttribute(
        'aria-pressed',
        String(showOriginal)
      );

      heroPhoto.title = showOriginal
        ? 'Click to view black & white photo'
        : 'Click to view original photo';

    }

    heroPhoto.addEventListener('click', toggleHeroPhoto);

    heroPhoto.style.cursor = 'pointer';

  }

})();