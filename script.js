/* ============================================
   CheckIn+ Platform - Main JavaScript
   Shared functionality and utilities
   ============================================ */

// ============================================
// Utility Functions
// ============================================

/**
 * Get current time in HH:MM AM/PM format
 */
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Get current date in YYYY-MM-DD format
 */
function getCurrentDate() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

/**
 * Format time to HH:MM AM/PM
 */
function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Format date to readable format
 */
function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Calculate duration between two times
 */
function calculateDuration(checkInTime, checkOutTime) {
  const checkIn = new Date(checkInTime);
  const checkOut = new Date(checkOutTime);
  const diffMs = checkOut - checkIn;
  const diffMins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMins / 60);
  const mins = diffMins % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  }
  return `${hours}h ${mins}m`;
}

/**
 * Show notification toast
 */
function showNotification(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `notification notification-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background-color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#7c3aed'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    font-weight: 600;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Add CSS animation styles if not already present
 */
function addAnimationStyles() {
  if (document.getElementById('animation-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'animation-styles';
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
    
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    
    @keyframes fadeOut {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
      }
    }
    
    @keyframes scaleIn {
      from {
        transform: scale(0.95);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    @keyframes shimmer {
      0% {
        background-position: -1000px 0;
      }
      100% {
        background-position: 1000px 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Initialize animation styles on page load
document.addEventListener('DOMContentLoaded', addAnimationStyles);

// ============================================
// Navigation & Sidebar
// ============================================

/**
 * Initialize sidebar navigation
 */
function initSidebar() {
  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Don't prevent default for actual navigation
      if (this.href !== '#' && !this.href.endsWith('#')) {
        return;
      }
      
      e.preventDefault();
      
      // Remove active class from all links
      sidebarLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
    });
  });
}

// ============================================
// Form Validation & Handling
// ============================================

/**
 * Initialize login form
 */
function initLoginForm() {
  const loginForm = document.querySelector('.login-form');
  if (!loginForm) return;
  
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const submitBtn = loginForm.querySelector('button[type="submit"]');
  
  // Add real-time validation
  emailInput.addEventListener('blur', function() {
    if (this.value && !isValidEmail(this.value)) {
      this.style.borderColor = '#ef4444';
      this.style.boxShadow = '0 0 15px rgba(239, 68, 68, 0.2)';
    } else {
      this.style.borderColor = '';
      this.style.boxShadow = '';
    }
  });
  
  emailInput.addEventListener('focus', function() {
    this.style.borderColor = '';
    this.style.boxShadow = '';
  });
  
  // Form submission
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Validation
    if (!email) {
      showNotification('Please enter your email address', 'error');
      emailInput.focus();
      return;
    }
    
    if (!isValidEmail(email)) {
      showNotification('Please enter a valid email address', 'error');
      emailInput.focus();
      return;
    }
    
    if (!password) {
      showNotification('Please enter your password', 'error');
      passwordInput.focus();
      return;
    }
    
    if (password.length < 6) {
      showNotification('Password must be at least 6 characters', 'error');
      passwordInput.focus();
      return;
    }
    
    // Simulate login
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    
    setTimeout(() => {
      showNotification('Login successful!', 'success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    }, 1000);
  });
}

// ============================================
// Dashboard Functionality
// ============================================

/**
 * Initialize dashboard
 */
function initDashboard() {
  initSidebar();
  initQuickActions();
  initRecentActivityTable();
  updateDashboardTime();
}

/**
 * Update dashboard with current time
 */
function updateDashboardTime() {
  const headerSubtitle = document.querySelector('.header-subtitle');
  if (headerSubtitle && headerSubtitle.textContent.includes('Here')) {
    setInterval(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      headerSubtitle.textContent = `Welcome back! Current time: ${timeString}`;
    }, 1000);
  }
}

/**
 * Initialize quick action buttons
 */
function initQuickActions() {
  const quickActionButtons = document.querySelectorAll('.stats-grid .card[style*="dashed"]');
  
  quickActionButtons.forEach(button => {
    button.addEventListener('click', function() {
      const title = this.querySelector('h4').textContent;
      showNotification(`Opening: ${title}`, 'info');
      
      // Add animation
      this.style.animation = 'scaleIn 0.3s ease';
    });
  });
}

/**
 * Initialize recent activity table interactions
 */
function initRecentActivityTable() {
  const tableRows = document.querySelectorAll('tbody tr');
  
  tableRows.forEach((row, index) => {
    row.addEventListener('mouseenter', function() {
      this.style.transform = 'translateX(4px)';
      this.style.transition = 'all 0.2s ease';
    });
    
    row.addEventListener('mouseleave', function() {
      this.style.transform = 'translateX(0)';
    });
    
    row.addEventListener('click', function() {
      const roomNumber = this.querySelector('strong').textContent;
      showNotification(`Viewing details for ${roomNumber}`, 'info');
    });
  });
}

// ============================================
// Room Monitoring Functionality
// ============================================

/**
 * Initialize room monitoring page
 */
function initRoomMonitoring() {
  initSidebar();
  initFilterButtons();
  initRoomCards();
  initRefreshButton();
}

/**
 * Initialize filter buttons
 */
function initFilterButtons() {
  const filterButtons = document.querySelectorAll('.header-actions .btn, section .btn-secondary');
  
  filterButtons.forEach(button => {
    if (button.textContent.includes('Filter') || button.textContent.includes('All Rooms')) {
      button.addEventListener('click', function() {
        showNotification('Applying filters...', 'info');
      });
    }
  });
}

/**
 * Initialize room card interactions
 */
function initRoomCards() {
  const roomCards = document.querySelectorAll('.room-card');
  
  roomCards.forEach(card => {
    const viewButton = card.querySelector('.btn');
    
    viewButton.addEventListener('click', function(e) {
      e.preventDefault();
      const roomNumber = card.querySelector('.room-number').textContent;
      const status = card.querySelector('.status-badge').textContent.trim();
      
      showNotification(`${roomNumber} - Status: ${status}`, 'info');
    });
    
    // Add hover effect
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

/**
 * Initialize refresh button
 */
function initRefreshButton() {
  const refreshButton = document.querySelector('.header-actions .btn:first-child');
  
  if (refreshButton && refreshButton.textContent.includes('Refresh')) {
    refreshButton.addEventListener('click', function() {
      this.style.animation = 'spin 0.6s ease';
      showNotification('Refreshing room status...', 'info');
      
      setTimeout(() => {
        this.style.animation = '';
        showNotification('Room status updated!', 'success');
      }, 600);
    });
    
    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// ============================================
// Room Logs Functionality
// ============================================

/**
 * Initialize room logs page
 */
function initRoomLogs() {
  initSidebar();
  initSearchAndFilter();
  initLogTableInteractions();
  initPaginationButtons();
}

/**
 * Initialize search and filter functionality
 */
function initSearchAndFilter() {
  const searchInput = document.querySelector('input[placeholder*="Search"]');
  const statusSelect = document.querySelector('select');
  const resetButton = document.querySelector('.header-actions .btn:nth-child(2)');
  
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const query = this.value.toLowerCase();
      const tableRows = document.querySelectorAll('tbody tr');
      let visibleCount = 0;
      
      tableRows.forEach(row => {
        const roomNumber = row.querySelector('strong').textContent.toLowerCase();
        const guestName = row.cells[1].textContent.toLowerCase();
        
        if (roomNumber.includes(query) || guestName.includes(query)) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });
      
      if (visibleCount === 0) {
        showNotification('No results found', 'info');
      }
    });
  }
  
  if (statusSelect) {
    statusSelect.addEventListener('change', function() {
      const selectedStatus = this.value.toLowerCase();
      const tableRows = document.querySelectorAll('tbody tr');
      let visibleCount = 0;
      
      tableRows.forEach(row => {
        if (selectedStatus === 'all statuses') {
          row.style.display = '';
          visibleCount++;
        } else {
          const statusBadge = row.querySelector('.status-badge');
          const rowStatus = statusBadge.textContent.trim().toLowerCase();
          
          if (rowStatus.includes(selectedStatus)) {
            row.style.display = '';
            visibleCount++;
          } else {
            row.style.display = 'none';
          }
        }
      });
      
      showNotification(`Showing ${visibleCount} records`, 'info');
    });
  }
  
  if (resetButton && resetButton.textContent.includes('Reset')) {
    resetButton.addEventListener('click', function() {
      if (searchInput) searchInput.value = '';
      if (statusSelect) statusSelect.value = 'All Statuses';
      
      const tableRows = document.querySelectorAll('tbody tr');
      tableRows.forEach(row => row.style.display = '');
      
      showNotification('Filters reset', 'success');
    });
  }
}

/**
 * Initialize log table interactions
 */
function initLogTableInteractions() {
  const tableRows = document.querySelectorAll('tbody tr');
  
  tableRows.forEach(row => {
    row.style.cursor = 'pointer';
    
    row.addEventListener('mouseenter', function() {
      this.style.backgroundColor = 'rgba(124, 58, 237, 0.15)';
      this.style.transform = 'scale(1.01)';
      this.style.transformOrigin = 'left';
    });
    
    row.addEventListener('mouseleave', function() {
      this.style.backgroundColor = '';
      this.style.transform = 'scale(1)';
    });
    
    row.addEventListener('click', function() {
      const roomNumber = this.querySelector('strong').textContent;
      const guestName = this.cells[1].textContent;
      showNotification(`Selected: ${roomNumber} - ${guestName}`, 'info');
    });
  });
}

/**
 * Initialize pagination buttons
 */
function initPaginationButtons() {
  const paginationButtons = document.querySelectorAll('section:last-child .btn');
  
  paginationButtons.forEach(button => {
    button.addEventListener('click', function() {
      if (this.textContent.includes('Previous') || this.textContent.includes('Next')) {
        showNotification(`Loading page...`, 'info');
      } else if (this.textContent !== '...') {
        showNotification(`Navigating to page ${this.textContent}`, 'info');
        this.style.borderColor = 'var(--accent-primary)';
        this.style.color = 'var(--accent-primary)';
      }
    });
  });
}

// ============================================
// Page Initialization
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Determine which page we're on and initialize accordingly
  const currentPage = window.location.pathname;
  
  if (currentPage.includes('index.html') || currentPage.endsWith('/')) {
    initLoginForm();
  } else if (currentPage.includes('dashboard.html')) {
    initDashboard();
  } else if (currentPage.includes('monitoring.html')) {
    initRoomMonitoring();
  } else if (currentPage.includes('roomlogs.html')) {
    initRoomLogs();
  }
});

// ============================================
// Export functions for external use
// ============================================
window.CheckInPlus = {
  getCurrentTime,
  getCurrentDate,
  formatTime,
  formatDate,
  calculateDuration,
  showNotification,
  isValidEmail
};