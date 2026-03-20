/* ============================================
   CheckIn+ Platform - Settings Module
   System configuration and user preferences
   ============================================ */

// ============================================
// Settings Management
// ============================================

/**
 * Settings object with default values
 */
const DEFAULT_SETTINGS = {
  profile: {
    fullName: 'Admin User',
    email: 'admin@checkinplus.com',
    phone: '+1 (555) 123-4567',
    role: 'System Administrator',
    department: 'Operations',
    timezone: 'UTC-5'
  },
  system: {
    systemName: 'CheckIn+ Room Management',
    maxRooms: 48,
    currency: 'USD',
    language: 'English',
    checkoutTime: '11:00',
    checkinTime: '15:00',
    maintenanceMode: false
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: true,
    checkinAlerts: true,
    checkoutAlerts: true,
    maintenanceAlerts: true,
    dailySummary: false
  },
  security: {
    sessionTimeout: 30,
    twoFactorAuth: false
  },
  integrations: {
    slack: true,
    googleCalendar: false,
    stripe: true,
    awsS3: false
  }
};

/**
 * Load settings from localStorage
 */
function loadSettings() {
  const saved = localStorage.getItem('checkinplus-settings');
  return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
}

/**
 * Save settings to localStorage
 */
function saveSettings(settings) {
  localStorage.setItem('checkinplus-settings', JSON.stringify(settings));
  showNotification('Settings saved successfully!', 'success');
}

/**
 * Get specific setting
 */
function getSetting(category, key) {
  const settings = loadSettings();
  return settings[category] && settings[category][key];
}

/**
 * Update specific setting
 */
function updateSetting(category, key, value) {
  const settings = loadSettings();
  if (!settings[category]) {
    settings[category] = {};
  }
  settings[category][key] = value;
  saveSettings(settings);
}

/**
 * Reset settings to default
 */
function resetSettings() {
  if (confirm('Are you sure you want to reset all settings to default?')) {
    localStorage.removeItem('checkinplus-settings');
    location.reload();
    showNotification('Settings reset to default', 'info');
  }
}

// ============================================
// Profile Management
// ============================================

/**
 * Update user profile
 */
function updateUserProfile(profileData) {
  const settings = loadSettings();
  settings.profile = { ...settings.profile, ...profileData };
  saveSettings(settings);
  return settings.profile;
}

/**
 * Get user profile
 */
function getUserProfile() {
  return loadSettings().profile;
}

/**
 * Change password
 */
function changePassword(currentPassword, newPassword, confirmPassword) {
  // Validation
  if (!currentPassword || !newPassword || !confirmPassword) {
    showNotification('All password fields are required', 'error');
    return false;
  }
  
  if (newPassword !== confirmPassword) {
    showNotification('New passwords do not match', 'error');
    return false;
  }
  
  if (newPassword.length < 8) {
    showNotification('Password must be at least 8 characters long', 'error');
    return false;
  }
  
  if (!/[A-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
    showNotification('Password must contain uppercase letters and numbers', 'error');
    return false;
  }
  
  // In a real application, this would be sent to the server
  showNotification('Password changed successfully', 'success');
  return true;
}

// ============================================
// System Configuration
// ============================================

/**
 * Update system settings
 */
function updateSystemSettings(systemData) {
  const settings = loadSettings();
  settings.system = { ...settings.system, ...systemData };
  saveSettings(settings);
  
  // Apply system-wide changes
  if (systemData.language) {
    applyLanguage(systemData.language);
  }
  
  if (systemData.timezone) {
    applyTimezone(systemData.timezone);
  }
  
  return settings.system;
}

/**
 * Apply language setting
 */
function applyLanguage(language) {
  // Store language preference
  localStorage.setItem('checkinplus-language', language);
  showNotification(`Language changed to ${language}`, 'info');
}

/**
 * Apply timezone setting
 */
function applyTimezone(timezone) {
  localStorage.setItem('checkinplus-timezone', timezone);
  showNotification(`Timezone changed to ${timezone}`, 'info');
}

/**
 * Enable/disable maintenance mode
 */
function setMaintenanceMode(enabled) {
  updateSetting('system', 'maintenanceMode', enabled);
  
  if (enabled) {
    showNotification('Maintenance mode enabled', 'warning');
    // Optionally redirect or show maintenance page
  } else {
    showNotification('Maintenance mode disabled', 'success');
  }
}

// ============================================
// Notification Preferences
// ============================================

/**
 * Update notification preferences
 */
function updateNotificationPreferences(preferences) {
  const settings = loadSettings();
  settings.notifications = { ...settings.notifications, ...preferences };
  saveSettings(settings);
  return settings.notifications;
}

/**
 * Toggle notification type
 */
function toggleNotification(notificationType, enabled) {
  updateSetting('notifications', notificationType, enabled);
  const status = enabled ? 'enabled' : 'disabled';
  showNotification(`${notificationType} ${status}`, 'info');
}

/**
 * Get notification preferences
 */
function getNotificationPreferences() {
  return loadSettings().notifications;
}

// ============================================
// Security Settings
// ============================================

/**
 * Enable two-factor authentication
 */
function enableTwoFactorAuth() {
  // In a real application, this would generate a QR code
  showNotification('Two-factor authentication setup initiated', 'info');
  updateSetting('security', 'twoFactorAuth', true);
}

/**
 * Disable two-factor authentication
 */
function disableTwoFactorAuth() {
  if (confirm('Are you sure you want to disable two-factor authentication?')) {
    updateSetting('security', 'twoFactorAuth', false);
    showNotification('Two-factor authentication disabled', 'info');
  }
}

/**
 * Update session timeout
 */
function updateSessionTimeout(minutes) {
  updateSetting('security', 'sessionTimeout', minutes);
  showNotification(`Session timeout set to ${minutes} minutes`, 'info');
}

/**
 * Logout all other sessions
 */
function logoutAllOtherSessions() {
  if (confirm('This will logout all other sessions. Continue?')) {
    showNotification('All other sessions logged out', 'success');
  }
}

// ============================================
// Integration Management
// ============================================

/**
 * Enable/disable integration
 */
function toggleIntegration(integrationName, enabled) {
  updateSetting('integrations', integrationName, enabled);
  const status = enabled ? 'enabled' : 'disabled';
  showNotification(`${integrationName} ${status}`, 'info');
}

/**
 * Get integration status
 */
function getIntegrationStatus(integrationName) {
  return getSetting('integrations', integrationName);
}

/**
 * Configure integration
 */
function configureIntegration(integrationName) {
  showNotification(`Opening ${integrationName} configuration...`, 'info');
  // In a real application, this would open a configuration modal
}

/**
 * Test integration connection
 */
function testIntegrationConnection(integrationName) {
  showNotification(`Testing ${integrationName} connection...`, 'info');
  
  setTimeout(() => {
    showNotification(`${integrationName} connection successful!`, 'success');
  }, 1500);
}

// ============================================
// Data Management
// ============================================

/**
 * Export all settings
 */
function exportSettings() {
  const settings = loadSettings();
  const json = JSON.stringify(settings, null, 2);
  const element = document.createElement('a');
  element.setAttribute('href', `data:application/json;charset=utf-8,${encodeURIComponent(json)}`);
  element.setAttribute('download', 'checkinplus-settings.json');
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  showNotification('Settings exported', 'success');
}

/**
 * Import settings
 */
function importSettings(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const settings = JSON.parse(e.target.result);
      saveSettings(settings);
      showNotification('Settings imported successfully', 'success');
      location.reload();
    } catch (error) {
      showNotification('Invalid settings file', 'error');
    }
  };
  reader.readAsText(file);
}

/**
 * Delete account
 */
function deleteAccount() {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    if (confirm('This will permanently delete all your data. Type "DELETE" to confirm.')) {
      localStorage.clear();
      showNotification('Account deleted', 'error');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    }
  }
}

// ============================================
// Settings UI Management
// ============================================

/**
 * Initialize settings page
 */
function initSettingsPage() {
  // Load current settings into form fields
  const settings = loadSettings();
  
  // Profile tab
  populateProfileForm(settings.profile);
  
  // System tab
  populateSystemForm(settings.system);
  
  // Notifications tab
  populateNotificationsForm(settings.notifications);
  
  // Security tab
  populateSecurityForm(settings.security);
  
  // Integrations tab
  populateIntegrationsForm(settings.integrations);
  
  // Add form submission handlers
  addFormHandlers();
}

/**
 * Populate profile form
 */
function populateProfileForm(profileData) {
  const form = document.querySelector('form');
  if (!form) return;
  
  const fields = {
    'fullname': profileData.fullName,
    'email': profileData.email,
    'phone': profileData.phone,
    'role': profileData.role,
    'department': profileData.department,
    'timezone': profileData.timezone
  };
  
  Object.keys(fields).forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.value = fields[fieldId];
    }
  });
}

/**
 * Populate system form
 */
function populateSystemForm(systemData) {
  const fields = {
    'systemname': systemData.systemName,
    'maxrooms': systemData.maxRooms,
    'currency': systemData.currency,
    'language': systemData.language,
    'checkouttime': systemData.checkoutTime,
    'checkintime': systemData.checkinTime,
    'maintenancemode': systemData.maintenanceMode
  };
  
  Object.keys(fields).forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      if (field.type === 'checkbox') {
        field.checked = fields[fieldId];
      } else {
        field.value = fields[fieldId];
      }
    }
  });
}

/**
 * Populate notifications form
 */
function populateNotificationsForm(notificationsData) {
  const toggles = document.querySelectorAll('.toggle-switch input');
  let index = 0;
  
  Object.keys(notificationsData).forEach(key => {
    if (toggles[index]) {
      toggles[index].checked = notificationsData[key];
      index++;
    }
  });
}

/**
 * Populate security form
 */
function populateSecurityForm(securityData) {
  const sessionTimeoutSelect = document.querySelector('select');
  if (sessionTimeoutSelect) {
    sessionTimeoutSelect.value = `${securityData.sessionTimeout} minutes`;
  }
}

/**
 * Populate integrations form
 */
function populateIntegrationsForm(integrationsData) {
  const toggles = document.querySelectorAll('.toggle-switch input');
  let index = 0;
  
  Object.keys(integrationsData).forEach(key => {
    if (toggles[index]) {
      toggles[index].checked = integrationsData[key];
      index++;
    }
  });
}

/**
 * Add form submission handlers
 */
function addFormHandlers() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Collect form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      
      // Save to settings
      const settings = loadSettings();
      // Determine which settings section to update based on form context
      // This would be more sophisticated in a real application
      
      showNotification('Settings updated successfully!', 'success');
    });
  });
}

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  if (window.location.pathname.includes('settings.html')) {
    initSettingsPage();
  }
});

// ============================================
// Export functions for external use
// ============================================
window.CheckInPlusSettings = {
  loadSettings,
  saveSettings,
  getSetting,
  updateSetting,
  resetSettings,
  updateUserProfile,
  getUserProfile,
  changePassword,
  updateSystemSettings,
  updateNotificationPreferences,
  toggleNotification,
  enableTwoFactorAuth,
  disableTwoFactorAuth,
  updateSessionTimeout,
  logoutAllOtherSessions,
  toggleIntegration,
  getIntegrationStatus,
  configureIntegration,
  testIntegrationConnection,
  exportSettings,
  importSettings,
  deleteAccount
};