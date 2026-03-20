/* ============================================
   CheckIn+ Platform - Advanced Features
   Real-time updates, animations, and effects
   ============================================ */

// ============================================
// Real-time Status Updates
// ============================================

/**
 * Simulate real-time room status updates
 */
function simulateRealTimeUpdates() {
  const roomCards = document.querySelectorAll('.room-card');
  const statuses = ['vacant', 'occupied', 'maintenance'];
  const statusColors = {
    vacant: '#10b981',
    occupied: '#ef4444',
    maintenance: '#f59e0b'
  };

  setInterval(() => {
    // Randomly update a room status for demo purposes
    if (Math.random() > 0.7 && roomCards.length > 0) {
      const randomCard = roomCards[Math.floor(Math.random() * roomCards.length)];
      const badge = randomCard.querySelector('.status-badge');
      
      if (badge) {
        const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
        badge.className = `status-badge status-${newStatus}`;
        badge.innerHTML = `<span class="status-indicator"></span>${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`;
      }
    }
  }, 5000);
}

// ============================================
// Advanced Card Interactions
// ============================================

/**
 * Add advanced hover effects to cards
 */
function addAdvancedCardEffects() {
  const cards = document.querySelectorAll('.card, .stat-card, .room-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      // Add glow effect
      this.style.boxShadow = '0 0 30px rgba(124, 58, 237, 0.6)';
      this.style.borderColor = 'rgba(124, 58, 237, 0.8)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
      this.style.borderColor = '';
    });
    
    // Add click ripple effect
    card.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, rgba(124, 58, 237, 0.6), transparent);
        border-radius: 50%;
        pointer-events: none;
        left: ${x}px;
        top: ${y}px;
        animation: rippleAnimation 0.6s ease-out;
      `;
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ============================================
// Dynamic Table Filtering with Animation
// ============================================

/**
 * Add smooth filtering animations to table rows
 */
function addTableFilterAnimation() {
  const tableRows = document.querySelectorAll('tbody tr');
  
  tableRows.forEach((row, index) => {
    row.style.animation = `fadeIn 0.3s ease-out ${index * 0.05}s both`;
  });
}

/**
 * Filter table with smooth transitions
 */
function filterTableWithAnimation(searchTerm, statusFilter = null) {
  const tableRows = document.querySelectorAll('tbody tr');
  let visibleCount = 0;
  
  tableRows.forEach(row => {
    const roomNumber = row.querySelector('strong').textContent.toLowerCase();
    const guestName = row.cells[1].textContent.toLowerCase();
    const status = row.querySelector('.status-badge') ? 
      row.querySelector('.status-badge').textContent.toLowerCase() : '';
    
    const matchesSearch = roomNumber.includes(searchTerm) || guestName.includes(searchTerm);
    const matchesStatus = !statusFilter || status.includes(statusFilter.toLowerCase());
    
    if (matchesSearch && matchesStatus) {
      row.style.display = '';
      row.style.animation = 'slideInLeft 0.3s ease-out';
      visibleCount++;
    } else {
      row.style.animation = 'fadeOut 0.3s ease-out';
      setTimeout(() => {
        row.style.display = 'none';
      }, 300);
    }
  });
  
  return visibleCount;
}

// ============================================
// Smooth Scrolling & Lazy Loading
// ============================================

/**
 * Implement smooth scroll to section
 */
function smoothScrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Lazy load images with fade-in effect
 */
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.style.animation = 'fadeIn 0.5s ease-out';
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

// ============================================
// Advanced Form Interactions
// ============================================

/**
 * Add character counter to input fields
 */
function addCharacterCounter(inputSelector, maxLength = 100) {
  const inputs = document.querySelectorAll(inputSelector);
  
  inputs.forEach(input => {
    const counter = document.createElement('small');
    counter.style.cssText = `
      display: block;
      margin-top: 0.25rem;
      color: var(--text-muted);
      font-size: 0.75rem;
    `;
    input.parentNode.appendChild(counter);
    
    input.addEventListener('input', function() {
      const remaining = maxLength - this.value.length;
      counter.textContent = `${this.value.length}/${maxLength} characters`;
      
      if (remaining < 10) {
        counter.style.color = '#f59e0b';
      } else if (remaining < 0) {
        counter.style.color = '#ef4444';
      } else {
        counter.style.color = 'var(--text-muted)';
      }
    });
  });
}

/**
 * Add password strength indicator
 */
function addPasswordStrengthIndicator(passwordInputSelector) {
  const inputs = document.querySelectorAll(passwordInputSelector);
  
  inputs.forEach(input => {
    const strengthBar = document.createElement('div');
    strengthBar.style.cssText = `
      width: 100%;
      height: 4px;
      background-color: var(--bg-tertiary);
      border-radius: 2px;
      margin-top: 0.5rem;
      overflow: hidden;
    `;
    
    const strengthFill = document.createElement('div');
    strengthFill.style.cssText = `
      height: 100%;
      width: 0%;
      transition: all 0.3s ease;
      background: linear-gradient(90deg, #ef4444, #f59e0b, #10b981);
    `;
    
    strengthBar.appendChild(strengthFill);
    input.parentNode.appendChild(strengthBar);
    
    input.addEventListener('input', function() {
      const strength = calculatePasswordStrength(this.value);
      strengthFill.style.width = `${strength * 25}%`;
    });
  });
}

/**
 * Calculate password strength (1-4)
 */
function calculatePasswordStrength(password) {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  
  return strength;
}

// ============================================
// Keyboard Shortcuts
// ============================================

/**
 * Initialize keyboard shortcuts
 */
function initKeyboardShortcuts() {
  document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const searchInput = document.querySelector('input[placeholder*="Search"]');
      if (searchInput) {
        searchInput.focus();
        showNotification('Search activated', 'info');
      }
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
      // Close any open modals
      const modals = document.querySelectorAll('.modal');
      modals.forEach(modal => modal.style.display = 'none');
    }
    
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      showNotification('Changes saved', 'success');
    }
  });
}

// ============================================
// Accessibility Enhancements
// ============================================

/**
 * Add ARIA labels and roles for better accessibility
 */
function enhanceAccessibility() {
  // Add role to main navigation
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) sidebar.setAttribute('role', 'navigation');
  
  // Add aria-labels to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach((btn, index) => {
    if (!btn.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', btn.textContent.trim());
    }
  });
  
  // Add aria-current to active menu items
  const activeMenuItems = document.querySelectorAll('.sidebar-menu a.active');
  activeMenuItems.forEach(item => {
    item.setAttribute('aria-current', 'page');
  });
}

// ============================================
// Performance Monitoring
// ============================================

/**
 * Log performance metrics
 */
function logPerformanceMetrics() {
  window.addEventListener('load', function() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    
    console.log(`Page Load Time: ${pageLoadTime}ms`);
    console.log(`DOM Content Loaded: ${perfData.domContentLoadedEventEnd - perfData.navigationStart}ms`);
    console.log(`Time to First Paint: ${perfData.responseEnd - perfData.navigationStart}ms`);
  });
}

// ============================================
// Theme Switching (Future Enhancement)
// ============================================

/**
 * Initialize theme switcher
 */
function initThemeSwitcher() {
  const savedTheme = localStorage.getItem('checkin-theme') || 'dark';
  applyTheme(savedTheme);
  
  // Listen for theme changes
  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = localStorage.getItem('checkin-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('checkin-theme', newTheme);
    });
  }
}

/**
 * Apply theme
 */
function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.style.setProperty('--bg-primary', '#ffffff');
    document.documentElement.style.setProperty('--bg-secondary', '#f5f5f5');
    document.documentElement.style.setProperty('--text-primary', '#000000');
    document.documentElement.style.setProperty('--text-secondary', '#666666');
  } else {
    // Reset to dark theme (default)
    document.documentElement.style.setProperty('--bg-primary', '#0b0b0f');
    document.documentElement.style.setProperty('--bg-secondary', '#14141c');
    document.documentElement.style.setProperty('--text-primary', '#ffffff');
    document.documentElement.style.setProperty('--text-secondary', '#9ca3af');
  }
}

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Add ripple animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnimation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  
  // Initialize all advanced features
  addAdvancedCardEffects();
  addTableFilterAnimation();
  initKeyboardShortcuts();
  enhanceAccessibility();
  logPerformanceMetrics();
  initThemeSwitcher();
  
  // Initialize room monitoring features if on that page
  if (window.location.pathname.includes('monitoring.html')) {
    simulateRealTimeUpdates();
  }
});

// Export functions for external use
window.CheckInPlusAdvanced = {
  simulateRealTimeUpdates,
  addAdvancedCardEffects,
  filterTableWithAnimation,
  smoothScrollToSection,
  lazyLoadImages,
  addCharacterCounter,
  addPasswordStrengthIndicator,
  initKeyboardShortcuts,
  enhanceAccessibility,
  applyTheme
};