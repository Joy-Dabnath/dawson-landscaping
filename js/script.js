/* ==========================================================
   DAWSON LANDSCAPING — LEAD GENERATION SCRIPT (ENHANCED)
   Sections:
    0.  Tracking helper (GA4 / GTM dataLayer)
    1.  Header compact on scroll
    2.  Mobile menu
    3.  Services dropdown (touch)
    4.  Global CTA click tracking + scroll-spy
    5.  GSAP hero + scroll reveals (reduced-motion aware)
    6.  Stats counters (rAF eased)
    7.  Before/After slider (mouse, touch, keyboard)
    8.  Testimonial slider (autoplay + manual)
    9.  FAQ accordion
    10. Multi-step quote form + validation + tracking
    11. Photo upload label
    12. Quote section subtle parallax
    13. Quote section view tracking
    14. Footer year
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================================
     0. TRACKING HELPER — pushes events to GA4 via GTM
  ========================================================== */
  window.dataLayer = window.dataLayer || [];
  const trackEvent = (eventName, params = {}) => {
    window.dataLayer.push({ event: eventName, ...params });
    // Helpful during development (remove in production if desired):
    // console.log("[track]", eventName, params);
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================
     1. HEADER — compact on scroll
  ========================================================== */
  const header = document.getElementById("header");
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("compact", window.scrollY > 50);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ==========================================================
     2. MOBILE MENU
  ========================================================== */
  const menuToggle = document.getElementById("mobileMenuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMobileMenu = () => {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      if (isOpen) {
        closeMobileMenu();
      } else {
        mobileMenu.hidden = false;
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close menu");
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      }
    });

    // Close when a menu link is clicked
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileMenu();
    });

    // Close when resizing back to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100) closeMobileMenu();
    });
  }

  /* ==========================================================
     3. SERVICES DROPDOWN (touch / click devices)
  ========================================================== */
  const dropdownParent = document.querySelector(".has-dropdown");
  const dropdownTrigger = dropdownParent
    ? dropdownParent.querySelector(".dropdown-trigger")
    : null;

  if (dropdownParent && dropdownTrigger) {
    dropdownTrigger.addEventListener("click", (e) => {
      // Desktop mouse users get hover behaviour already
      if (window.matchMedia("(hover: hover)").matches) return;
      e.preventDefault();
      dropdownParent.classList.toggle("dropdown-open");
    });

    document.addEventListener("click", (e) => {
      if (!dropdownParent.contains(e.target)) {
        dropdownParent.classList.remove("dropdown-open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") dropdownParent.classList.remove("dropdown-open");
    });
  }

  /* ==========================================================
     4. GLOBAL CTA CLICK TRACKING + SCROLL-SPY
     Any element with [data-track] pushes its event to GA4.
  ========================================================== */
  document.addEventListener("click", (e) => {
    const tracked = e.target.closest("[data-track]");
    if (!tracked) return;
    trackEvent(tracked.dataset.track, {
      cta_location: tracked.dataset.location || "unknown",
      event_category: "engagement"
    });
  });

  // Scroll-spy: highlight active nav link while scrolling
  const spySections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");
  if ("IntersectionObserver" in window && spySections.length && navLinks.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === "#" + id;
          link.classList.toggle("active", isActive);
          if (isActive && link.closest(".has-dropdown")) {
            link.closest(".has-dropdown")
              .querySelector(".dropdown-trigger")
              .classList.add("active");
          }
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spySections.forEach((s) => spy.observe(s));
  }

  /* ==========================================================
     5. GSAP ANIMATIONS (guarded + reduced-motion aware)
  ========================================================== */
  const gsapReady = typeof gsap !== "undefined";
  const scrollTriggerReady = typeof ScrollTrigger !== "undefined";
  if (gsapReady && scrollTriggerReady) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (gsapReady && !prefersReducedMotion) {
    // --- Hero entrance timeline ---
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .to("#heroBg", { opacity: 1, duration: 1.2 }, 0)
      .to("#heroBg", { scale: 1.0, duration: 12, ease: "none" }, 0) // subtle Ken Burns
      .to(".hero-overlay", { opacity: 1, duration: 1.0 }, 0.2)
      .to(".line-1", { y: "0%", duration: 0.8 }, 0.4)
      .to(".line-2", { y: "0%", duration: 0.8 }, 0.65)
      .to(".hero-subtitle", { opacity: 1, y: 0, duration: 0.7 }, 0.95)
      .to(".hero-ctas", { opacity: 1, y: 0, duration: 0.7 }, 1.15)
      .to(".trust-item", { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, 1.35);

    // --- Scroll-triggered reveals ---
    if (scrollTriggerReady) {
      gsap.to(".service-card", {
        opacity: 1, y: 0,
        duration: 0.6, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: ".services-cards-grid", start: "top 82%", toggleActions: "play none none none" }
      });

      gsap.from(".ba-info-col", {
        opacity: 0, x: -30, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: ".before-after-section", start: "top 75%" }
      });

      gsap.from(".ba-slider-wrapper", {
        opacity: 0, x: 30, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: ".before-after-section", start: "top 75%" }
      });

      gsap.from(".reason-item", {
        opacity: 0, y: 24, duration: 0.55, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: ".why-reasons-grid", start: "top 82%" }
      });

      gsap.from(".process-step", {
        opacity: 0, y: 24, duration: 0.55, stagger: 0.12, ease: "power2.out",
        scrollTrigger: { trigger: ".process-grid", start: "top 82%" }
      });

      gsap.from(".project-card", {
        opacity: 0, y: 26, duration: 0.6, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: ".projects-grid", start: "top 82%" }
      });
    }
  } else {
    // No GSAP or reduced motion → make everything visible immediately
    document.querySelectorAll(
      ".service-card, .trust-item, .hero-bg-img, .hero-overlay, .hero-subtitle, .hero-ctas"
    ).forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    document.querySelectorAll(".line").forEach((el) => {
      el.style.transform = "none";
    });
  }

  /* ==========================================================
     6. STATS COUNTERS (requestAnimationFrame + easing)
  ========================================================== */
  const statNumbers = document.querySelectorAll(".stat-number");
  let counterStarted = false;

  const animateCount = (numEl, target) => {
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      numEl.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        numEl.textContent = target;
      }
    };
    requestAnimationFrame(tick);
  };

  const startCounters = () => {
    statNumbers.forEach((numEl) => {
      const target = parseInt(numEl.getAttribute("data-target"), 10);
      if (isNaN(target)) return;
      if (prefersReducedMotion) {
        numEl.textContent = target;
        return;
      }
      animateCount(numEl, target);
    });
  };

  const statsSection = document.querySelector(".why-stats-grid");
  if (statsSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counterStarted) {
          counterStarted = true;
          startCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(statsSection);
  } else if (statsSection) {
    startCounters();
  }

  /* ==========================================================
     7. BEFORE & AFTER SLIDER (mouse + touch + keyboard)
  ========================================================== */
  const slider = document.getElementById("baSlider");
  const beforeLayer = document.getElementById("baBeforeLayer");
  const handle = document.getElementById("baHandle");
  const beforeImg = beforeLayer ? beforeLayer.querySelector("img") : null;
  let baUsed = false;

  if (slider && beforeLayer && handle && beforeImg) {
    let isDragging = false;

    // Keep inner before image at full slider width for correct ratio
    const updateInnerImgWidth = () => {
      beforeImg.style.width = slider.offsetWidth + "px";
    };
    updateInnerImgWidth();
    window.addEventListener("resize", updateInnerImgWidth);

    const setSliderPosition = (clientX) => {
      const rect = slider.getBoundingClientRect();
      let x = clientX - rect.left;
      if (x < 0) x = 0;
      if (x > rect.width) x = rect.width;
      const percentage = (x / rect.width) * 100;
      beforeLayer.style.width = percentage + "%";
      handle.style.left = percentage + "%";
      handle.setAttribute("aria-valuenow", Math.round(percentage));
      if (!baUsed) {
        baUsed = true;
        trackEvent("ba_slider_use", { cta_location: "before_after" });
      }
    };

    // Mouse
    slider.addEventListener("mousedown", (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });
    window.addEventListener("mouseup", () => { isDragging = false; });

    // Touch
    slider.addEventListener("touchstart", (e) => {
      isDragging = true;
      if (e.touches[0]) setSliderPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      if (e.touches[0]) setSliderPosition(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchend", () => { isDragging = false; });

    // Keyboard accessibility
    handle.addEventListener("keydown", (e) => {
      const current = parseFloat(handle.getAttribute("aria-valuenow")) || 50;
      let next = current;
      if (e.key === "ArrowLeft") next = Math.max(0, current - 5);
      if (e.key === "ArrowRight") next = Math.min(100, current + 5);
      if (next !== current) {
        e.preventDefault();
        const rect = slider.getBoundingClientRect();
        setSliderPosition(rect.left + (next / 100) * rect.width);
      }
    });
  }

  /* ==========================================================
     8. TESTIMONIAL SLIDER (manual + autoplay)
  ========================================================== */
  const slides = document.querySelectorAll(".testimonial-slide");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");
  const testimonialsWrapper = document.querySelector(".testimonials-wrapper");
  let currentSlide = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 6000;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    trackEvent("testimonial_view", { slide_index: index + 1 });
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  };

  const startAutoplay = () => {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
  };

  const stopAutoplay = () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  if (prevBtn && nextBtn && slides.length > 0) {
    nextBtn.addEventListener("click", () => { nextSlide(); startAutoplay(); });
    prevBtn.addEventListener("click", () => { prevSlide(); startAutoplay(); });

    // Pause on hover / focus for usability
    if (testimonialsWrapper) {
      testimonialsWrapper.addEventListener("mouseenter", stopAutoplay);
      testimonialsWrapper.addEventListener("mouseleave", startAutoplay);
      testimonialsWrapper.addEventListener("focusin", stopAutoplay);
      testimonialsWrapper.addEventListener("focusout", startAutoplay);
    }
    startAutoplay();
  }

  /* ==========================================================
     9. FAQ ACCORDION
  ========================================================== */
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.parentElement;
      const faqAnswer = faqItem.querySelector(".faq-answer");
      const toggleIcon = question.querySelector(".faq-toggle-icon");
      const isOpen = faqItem.classList.contains("active");

      // Close others (accordion behaviour)
      document.querySelectorAll(".faq-item.active").forEach((openItem) => {
        if (openItem !== faqItem) {
          openItem.classList.remove("active");
          openItem.querySelector(".faq-answer").style.maxHeight = null;
          openItem.querySelector(".faq-toggle-icon").textContent = "+";
          openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        }
      });

      if (isOpen) {
        faqItem.classList.remove("active");
        faqAnswer.style.maxHeight = null;
        toggleIcon.textContent = "+";
        question.setAttribute("aria-expanded", "false");
      } else {
        faqItem.classList.add("active");
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
        toggleIcon.textContent = "−";
        question.setAttribute("aria-expanded", "true");
        trackEvent("faq_expand", {
          question: question.textContent.replace("+", "").replace("−", "").trim().slice(0, 80)
        });
      }
    });
  });

  /* ==========================================================
     10. MULTI-STEP QUOTE FORM
  ========================================================== */
  const quoteForm = document.getElementById("quoteForm");
  const formSuccess = document.getElementById("formSuccess");
  const formSteps = quoteForm ? quoteForm.querySelectorAll(".form-step") : [];
  const progressSteps = quoteForm ? quoteForm.querySelectorAll(".progress-step") : [];
  const progressFill = document.getElementById("progressFill");
  const nextBtnForm = document.getElementById("formNext");
  const backBtnForm = document.getElementById("formBack");
  const submitBtnForm = document.getElementById("formSubmit");
  let currentFormStep = 1;
  let formStarted = false;
  const totalSteps = formSteps.length || 3;

  const markFormStarted = () => {
    if (!formStarted) {
      formStarted = true;
      trackEvent("quote_form_start", { cta_location: "quote_section" });
    }
  };

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const validatePhone = (value) => /^[\d\s()+-]{8,}$/.test(value);

  const updateFormUI = () => {
    formSteps.forEach((step) => {
      step.classList.toggle("active", parseInt(step.dataset.step, 10) === currentFormStep);
    });
    progressSteps.forEach((pStep) => {
      const n = parseInt(pStep.dataset.step, 10);
      pStep.classList.toggle("active", n === currentFormStep);
      pStep.classList.toggle("complete", n < currentFormStep);
    });
    if (progressFill) {
      const pct = ((currentFormStep - 1) / (totalSteps - 1)) * 100;
      progressFill.style.width = Math.max(pct, 8) + "%";
    }
    if (backBtnForm) backBtnForm.hidden = currentFormStep === 1;
    if (nextBtnForm) nextBtnForm.hidden = currentFormStep === totalSteps;
    if (submitBtnForm) submitBtnForm.hidden = currentFormStep !== totalSteps;
  };

  const validateStep = (step) => {
    if (step === 1) {
      const checked = quoteForm.querySelector('input[name="service"]:checked');
      const err = document.getElementById("step1Error");
      if (!checked) {
        if (err) err.hidden = false;
        trackEvent("form_error", { step: 1, reason: "no_service_selected" });
        return false;
      }
      if (err) err.hidden = true;
      return true;
    }
    if (step === 2) {
      const suburb = document.getElementById("suburb");
      const err = document.getElementById("step2Error");
      if (!suburb || !suburb.value) {
        if (err) err.hidden = false;
        trackEvent("form_error", { step: 2, reason: "no_suburb" });
        return false;
      }
      if (err) err.hidden = true;
      return true;
    }
    if (step === 3) {
      const name = document.getElementById("fullName");
      const phone = document.getElementById("phone");
      const email = document.getElementById("email");
      const err = document.getElementById("step3Error");
      const valid =
        name && name.value.trim().length >= 2 &&
        phone && validatePhone(phone.value.trim()) &&
        email && validateEmail(email.value.trim());
      if (!valid) {
        if (err) err.hidden = false;
        trackEvent("form_error", { step: 3, reason: "invalid_contact_details" });
        return false;
      }
      if (err) err.hidden = true;
      return true;
    }
    return true;
  };

  if (quoteForm) {
    quoteForm.addEventListener("change", markFormStarted);
    quoteForm.addEventListener("focusin", markFormStarted);

    // UX enhancement: auto-advance after selecting a service
    quoteForm.querySelectorAll('input[name="service"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const err = document.getElementById("step1Error");
        if (err) err.hidden = true;
        markFormStarted();
        setTimeout(() => {
          if (currentFormStep === 1) {
            currentFormStep = 2;
            updateFormUI();
            trackEvent("form_step_view", { step: 2 });
          }
        }, 350);
      });
    });

    if (nextBtnForm) {
      nextBtnForm.addEventListener("click", () => {
        if (!validateStep(currentFormStep)) return;
        currentFormStep = Math.min(currentFormStep + 1, totalSteps);
        updateFormUI();
        trackEvent("form_step_view", { step: currentFormStep });
      });
    }

    if (backBtnForm) {
      backBtnForm.addEventListener("click", () => {
        currentFormStep = Math.max(currentFormStep - 1, 1);
        updateFormUI();
      });
    }

    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Honeypot check
      const honeypot = quoteForm.querySelector('input[name="company_website"]');
      if (honeypot && honeypot.value !== "") return; // bot detected, silently drop

      if (!validateStep(3)) return;

      const service = quoteForm.querySelector('input[name="service"]:checked');
      const suburb = document.getElementById("suburb");
      const budget = document.getElementById("budget");

      // Loading state
      if (submitBtnForm) {
        submitBtnForm.disabled = true;
        submitBtnForm.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Submitting…';
      }

      /* =====================================================
         ➜ BACKEND WIRING (WordPress):
         Replace this block with a fetch() POST to your form
         endpoint, e.g. Fluent Forms / WPForms / admin-ajax.
         Example:
         fetch("/wp-json/dawson/v1/quote", {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify(Object.fromEntries(new FormData(quoteForm)))
         });
      ===================================================== */
      trackEvent("generate_lead", {
        service: service ? service.value : "unknown",
        suburb: suburb ? suburb.value : "unknown",
        budget: budget && budget.value ? budget.value : "not_provided",
        cta_location: "quote_form"
      });

      setTimeout(() => {
        quoteForm.hidden = true;
        if (formSuccess) {
          formSuccess.hidden = false;
          formSuccess.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "center"
          });
        }
        trackEvent("lead_form_success", { cta_location: "quote_form" });
      }, 900);
    });

    updateFormUI();
  }

  /* ==========================================================
     11. PHOTO UPLOAD LABEL
  ========================================================== */
  const photoInput = document.getElementById("projectPhotos");
  const photoLabel = document.getElementById("photoLabel");

  if (photoInput && photoLabel) {
    photoInput.addEventListener("change", () => {
      const count = photoInput.files ? photoInput.files.length : 0;
      const uploadBox = photoInput.closest(".photo-upload");
      if (count > 0) {
        photoLabel.textContent = count === 1 ? "1 photo selected" : count + " photos selected";
        if (uploadBox) uploadBox.classList.add("has-files");
        trackEvent("file_upload", { file_count: count });
      } else {
        photoLabel.textContent = "Upload photos of your space (optional)";
        if (uploadBox) uploadBox.classList.remove("has-files");
      }
    });
  }

  /* ==========================================================
     12. QUOTE SECTION — subtle background parallax
  ========================================================== */
  const quoteSection = document.querySelector(".quote-section");
  const quoteBg = quoteSection ? quoteSection.querySelector(".quote-bg") : null;

  if (quoteSection && quoteBg && !prefersReducedMotion) {
    quoteSection.addEventListener("mousemove", (e) => {
      const rect = quoteSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      quoteBg.style.transform = "translate(" + x * -12 + "px, " + y * -12 + "px)";
    });
    quoteSection.addEventListener("mouseleave", () => {
      quoteBg.style.transform = "translate(0, 0)";
    });
  }

  /* ==========================================================
     13. QUOTE SECTION VIEW TRACKING (lead funnel analytics)
  ========================================================== */
  if (quoteSection && "IntersectionObserver" in window) {
    const quoteObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          trackEvent("quote_section_view", { cta_location: "quote_section" });
          quoteObserver.disconnect();
        }
      });
    }, { threshold: 0.25 });
    quoteObserver.observe(quoteSection);
  }

  /* ==========================================================
     14. FOOTER YEAR
  ========================================================== */
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});