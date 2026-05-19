/**
 * ALFA HUBS - CUSTOM JAVASCRIPT
 * @author Mohammed Sabry (Mohammedsabry13)
 * @github https://github.com/Mohammedsabry13
 * @copyright 2026 Mohammed Sabry. All rights reserved.
 * Pure JavaScript with Bootstrap 5
 */

(function () {
  "use strict";

  // ==========================================
  // SMOOTH SCROLLING FOR ANCHOR LINKS
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip empty anchors or just "#"
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        // Close mobile menu if open
        const navbarCollapse = document.querySelector(".navbar-collapse");
        if (navbarCollapse && navbarCollapse.classList.contains("show")) {
          const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
            toggle: false,
          });
          bsCollapse.hide();
        }

        // Smooth scroll to target
        const headerOffset = 80; // Height of fixed header
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ==========================================
  // NAVBAR BACKGROUND ON SCROLL
  // ==========================================
  const header = document.getElementById("header");
  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        header.classList.add("shadow-lg");
      } else {
        header.classList.remove("shadow-lg");
      }
    });
  }

  // ==========================================
  // FORM VALIDATION
  // ==========================================
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form values
      const name = this.querySelector('input[placeholder="Name"]').value;
      const company = this.querySelector(
        'input[placeholder="Company Name"]',
      ).value;
      const email = this.querySelector(
        'input[placeholder="Email Address"]',
      ).value;
      const mobile = this.querySelector(
        'input[placeholder="Mobile Number"]',
      ).value;
      const message = this.querySelector(
        'textarea[placeholder="Message"]',
      ).value;
      const recaptcha = this.querySelector("#recaptcha").checked;

      // Basic validation
      if (!name || !email || !message) {
        showAlert("Please fill in all required fields", "warning");
        return;
      }

      if (!validateEmail(email)) {
        showAlert("Please enter a valid email address", "warning");
        return;
      }

      if (!recaptcha) {
        showAlert("Please verify that you are not a robot", "warning");
        return;
      }

      // Show success message
      showAlert(
        "Thank you for contacting us! We will get back to you soon.",
        "success",
      );

      // Reset form
      this.reset();
    });
  }

  // ==========================================
  // EMAIL VALIDATION
  // ==========================================
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // ==========================================
  // SHOW ALERT FUNCTION
  // ==========================================
  function showAlert(message, type) {
    // Remove existing alerts
    const existingAlert = document.querySelector(".custom-alert");
    if (existingAlert) {
      existingAlert.remove();
    }

    // Create alert element
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type} alert-dismissible fade show custom-alert position-fixed`;
    alertDiv.style.cssText =
      "top: 100px; right: 20px; z-index: 9999; min-width: 300px; max-width: 500px;";
    alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
      if (alertDiv.parentElement) {
        alertDiv.remove();
      }
    }, 5000);
  }

  // ==========================================
  // ACCORDION AUTO-CLOSE (Why Us Section)
  // ==========================================
  const whyUsAccordions = document.querySelectorAll(
    "#Why_Us .accordion-button",
  );
  whyUsAccordions.forEach((button) => {
    button.addEventListener("click", function () {
      // Add smooth transition
      const parent = this.closest(".accordion-item");
      if (parent) {
        parent.style.transition = "all 0.3s ease";
      }
    });
  });

  // ==========================================
  // LAZY LOADING FOR IMAGES
  // ==========================================
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => {
      imageObserver.observe(img);
    });
  }

  // ==========================================
  // BACK TO TOP BUTTON
  // ==========================================
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = "↑";
  backToTopBtn.className = "btn btn-primary btn-back-to-top";
  backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: none;
        z-index: 1000;
        font-size: 1.5rem;
        line-height: 1;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
    `;
  document.body.appendChild(backToTopBtn);

  // Show/hide back to top button
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTopBtn.style.display = "block";
      setTimeout(() => {
        backToTopBtn.style.opacity = "1";
        backToTopBtn.style.transform = "scale(1)";
      }, 10);
    } else {
      backToTopBtn.style.opacity = "0";
      backToTopBtn.style.transform = "scale(0.8)";
      setTimeout(() => {
        if (window.scrollY <= 500) {
          backToTopBtn.style.display = "none";
        }
      }, 300);
    }
  });

  // Back to top functionality
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // ==========================================
  // MOBILE MENU AUTO-CLOSE ON RESIZE
  // ==========================================
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth >= 992) {
        const navbarCollapse = document.querySelector(".navbar-collapse.show");
        if (navbarCollapse) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) {
            bsCollapse.hide();
          }
        }
      }
    }, 250);
  });

  // ==========================================
  // PREVENT EXTERNAL LINK ISSUES IN IFRAME
  // ==========================================
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      // Check if we're in an iframe
      if (window.self !== window.top) {
        e.preventDefault();
        // Try to open in parent window
        if (window.parent) {
          window.parent.postMessage(
            {
              type: "OPEN_EXTERNAL_URL",
              url: this.href,
            },
            "*",
          );
        }
      }
    });
  });
})();

// حدد جميع أزرار العناوين
const strategyHeaders = document.querySelectorAll(
  ".unifamtrade-strategy-header",
);

// أضف حدث النقر لكل زر
strategyHeaders.forEach((header) => {
  header.addEventListener("click", function () {
    // احصل على العنصر الأب (strategy-item)
    const strategyItem = this.parentElement;

    // احصل على أيقونة السهم
    const chevron = this.querySelector(".unifamtrade-chevron-icon");

    // تبديل الحالة (فتح/إغلاق)
    const isExpanded = strategyItem.classList.contains(
      "unifamtrade-strategy-expanded",
    );

    if (isExpanded) {
      // إذا كان مفتوحاً، أغلقه
      strategyItem.classList.remove("unifamtrade-strategy-expanded");
      chevron.classList.remove("unifamtrade-chevron-up");
    } else {
      // إذا كان مغلقاً، افتحه
      strategyItem.classList.add("unifamtrade-strategy-expanded");
      chevron.classList.add("unifamtrade-chevron-up");
    }
  });
});

/**
 * ALFA HUBS - CUSTOM JAVASCRIPT
 * @author Mohammed Sabry (Mohammedsabry13)
 * @github https://github.com/Mohammedsabry13
 * @copyright 2026 Mohammed Sabry. All rights reserved.
 * Pure JavaScript with Bootstrap 5
 */
