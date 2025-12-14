/**
 * Shifra Training Center - Main JavaScript File
 * Handles interactive features and DOM manipulation
 */

// ============================================
// DOCUMENT READY
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  initializeEventListeners();
  initializeAnimations();
  initializeNavigation();
});

// ============================================
// INITIALIZATION FUNCTIONS
// ============================================

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
  // Button click handlers
  const exploreCourseBtn = document.querySelector(".btn-explore");
  const registerBtn = document.querySelector(".btn-register");
  const viewCourseBtns = document.querySelectorAll(".btn-view-course");
  const featureBtns = document.querySelectorAll(".btn-feature");

  if (exploreCourseBtn) {
    exploreCourseBtn.addEventListener("click", handleExploreClick);
  }

  if (registerBtn) {
    registerBtn.addEventListener("click", handleRegisterClick);
  }

  viewCourseBtns.forEach((btn) => {
    btn.addEventListener("click", handleViewCourseClick);
  });

  featureBtns.forEach((btn) => {
    btn.addEventListener("click", handleFeatureClick);
  });

  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('.navbar-nav a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener("click", handleNavLinkClick);
  });

  // Window scroll events
  window.addEventListener("scroll", handleScroll);
}

/**
 * Initialize animations on page load
 */
function initializeAnimations() {
  // Add fade-in animation to cards on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all cards
  const cards = document.querySelectorAll(
    ".offer-card, .course-card, .testimonial-card, .why-choose-card"
  );
  cards.forEach((card) => {
    observer.observe(card);
  });
}

/**
 * Initialize navigation functionality
 */
function initializeNavigation() {
  // Close navbar when a link is clicked
  const navbarToggler = document.querySelector(".navbar-toggler");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  if (navbarToggler) {
    navbarToggler.addEventListener("click", function () {
      // Bootstrap handles this automatically, but we can add custom logic here
    });
  }

  // Close navbar when clicking outside
  document.addEventListener("click", function (event) {
    const navbar = document.querySelector(".navbar");
    if (navbar && !navbar.contains(event.target)) {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        navbarToggler.click();
      }
    }
  });
}

// ============================================
// EVENT HANDLERS
// ============================================

/**
 * Handle explore courses button click
 */
function handleExploreClick(event) {
  event.preventDefault();
  console.log("Explore Courses clicked");

  // Scroll to featured courses section
  const featuredSection = document.querySelector(".featured-courses-section");
  if (featuredSection) {
    featuredSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Show a toast notification
  showNotification("Exploring courses...", "info");
}

/**
 * Handle register button click
 */
function handleRegisterClick(event) {
  event.preventDefault();
  console.log("Register Now clicked");

  // Show a modal or redirect to registration page
  showNotification("Redirecting to registration...", "success");

  // Simulate redirect after 1 second
  setTimeout(() => {
    // In a real application, this would redirect to a registration page
    // window.location.href = '/register';
    console.log("Would redirect to registration page");
  }, 1000);
}

/**
 * Handle view course button click
 */
function handleViewCourseClick(event) {
  event.preventDefault();
  const courseTitle = event.target
    .closest(".course-card")
    .querySelector(".course-title").textContent;
  console.log("View Course clicked for:", courseTitle);

  showNotification(`Opening ${courseTitle} course...`, "info");

  // In a real application, this would navigate to the course page
  // window.location.href = `/courses/${courseTitle.toLowerCase()}`;
}

/**
 * Handle feature button click
 */
function handleFeatureClick(event) {
  event.preventDefault();
  const featureName = event.target.textContent;
  console.log("Feature clicked:", featureName);

  showNotification(`Exploring ${featureName}...`, "info");
}

/**
 * Handle navigation link click
 */
function handleNavLinkClick(event) {
  const href = event.currentTarget.getAttribute("href");

  // Only handle anchor links
  if (href.startsWith("#")) {
    event.preventDefault();
    const targetElement = document.querySelector(href);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  }
}

/**
 * Handle scroll events
 */
function handleScroll() {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Show a notification toast
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, info, warning)
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
function showNotification(message, type = "info", duration = 3000) {
  // Create toast container if it doesn't exist
  let toastContainer = document.querySelector(".toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.className = "toast-container";
    toastContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
        `;
    document.body.appendChild(toastContainer);
  }

  // Create toast element
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.style.cssText = `
        background-color: ${getToastColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        margin-bottom: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
    `;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  // Remove toast after duration
  setTimeout(() => {
    toast.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

/**
 * Get toast background color based on type
 * @param {string} type - The type of notification
 * @returns {string} - The color code
 */
function getToastColor(type) {
  const colors = {
    success: "#28a745",
    error: "#dc3545",
    info: "#17a2b8",
    warning: "#ffc107",
  };
  return colors[type] || colors.info;
}

/**
 * Debounce function for performance optimization
 * @param {function} func - The function to debounce
 * @param {number} wait - The wait time in milliseconds
 * @returns {function} - The debounced function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function for performance optimization
 * @param {function} func - The function to throttle
 * @param {number} limit - The limit time in milliseconds
 * @returns {function} - The throttled function
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// ============================================
// ANIMATIONS
// ============================================

// Add CSS animations dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .navbar.scrolled {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);

// ============================================
// EXPORT FUNCTIONS (for testing or external use)
// ============================================

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    showNotification,
    debounce,
    throttle,
    handleExploreClick,
    handleRegisterClick,
    handleViewCourseClick,
    handleFeatureClick,
  };
}
