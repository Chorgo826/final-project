document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hamburger Menu + ARIA sync (coexist with inline script safely)
  const hamburger = document.getElementById('hamburger-toggle');
  const menuList = document.getElementById('mobile-menu');
  const menuLinks = document.querySelectorAll('.menu-link');

  if (hamburger && menuList) {
    // Ensure ARIA reflects state even if another handler toggles classes
    const syncAria = () => {
      const expanded = hamburger.classList.contains('is-active');
      hamburger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    };

    // MutationObserver to react to class changes applied elsewhere
    const observer = new MutationObserver(syncAria);
    observer.observe(hamburger, { attributes: true, attributeFilter: ['class'] });
    syncAria();

    // Keyboard accessibility
    hamburger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
      }
    });

    // Close menu on link click (defensive; inline script may already do this)
    menuLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (menuList.classList.contains('active')) {
          // Mirror inline toggle without redefining it
          hamburger.classList.remove('is-active');
          menuList.classList.remove('active');
          syncAria();
        }
      });
    });
  }

  // Reveal-on-scroll using IntersectionObserver
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('revealed'));
    } else {
      const io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
      );
      revealEls.forEach((el, idx) => {
        // Apply subtle stagger via delay classes
        if (idx % 3 === 1) el.classList.add('delay-1');
        if (idx % 3 === 2) el.classList.add('delay-2');
        io.observe(el);
      });
    }
  }

  // Lightweight parallax for hero background and orbs (GPU-accelerated)
  const heroPattern = document.querySelector('.hero-pattern-bg');
  const orbA = document.querySelector('.orb-a');
  const orbB = document.querySelector('.orb-b');
  const orbC = document.querySelector('.orb-c');

  if (!prefersReduced && (heroPattern || orbA || orbB || orbC)) {
    let latestY = window.scrollY;
    let ticking = false;

    const applyParallax = () => {
      const y = latestY;
      const p = y * 0.08; // pattern slower
      const o1 = y * 0.12;
      const o2 = y * -0.10;
      const o3 = y * 0.06;

      if (heroPattern) {
        heroPattern.style.transform = `translate3d(0, ${p}px, 0)`;
      }
      if (orbA) orbA.style.transform = `translate3d(0, ${o1}px, 0)`;
      if (orbB) orbB.style.transform = `translate3d(0, ${o2}px, 0)`;
      if (orbC) orbC.style.transform = `translate3d(0, ${o3}px, 0)`;

      ticking = false;
    };

    const onScroll = () => {
      latestY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    applyParallax();
  }

  // Fake contact send handler
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (form) {
    const submitBtn = form.querySelector('.form-submit-btn');
    const inputs = Array.from(form.querySelectorAll('input, textarea, button'));

    const setLoading = (loading) => {
      if (!submitBtn) return;
      if (loading) {
        submitBtn.classList.add('is-loading');
        submitBtn.setAttribute('aria-busy', 'true');
        submitBtn.firstChild && (submitBtn.firstChild.nodeValue = 'Sending… ');
      } else {
        submitBtn.classList.remove('is-loading');
        submitBtn.setAttribute('aria-busy', 'false');
        submitBtn.firstChild && (submitBtn.firstChild.nodeValue = 'Send Message ');
      }
    };

    const enableForm = (enabled) => {
      inputs.forEach((el) => { el.disabled = !enabled; });
    };

    const showStatus = (msg, type = 'success') => {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.remove('success', 'error');
      statusEl.classList.add(type);
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // basic front-end validation
      const name = form.name?.value?.trim();
      const email = form.email?.value?.trim();
      const message = form.message?.value?.trim();
      if (!name || !email || !message) {
        showStatus('Please fill in all fields.', 'error');
        return;
      }

      showStatus('');
      setLoading(true);
      enableForm(false);

      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 800;
      window.setTimeout(() => {
        // Simulated success
        setLoading(false);
        enableForm(true);
        form.reset();
        showStatus('Thanks! Your message has been sent (simulated).', 'success');
      }, delay);
    });
  }
});