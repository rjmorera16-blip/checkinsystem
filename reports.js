/* ============================================
   CheckIn+ Platform - Reports Module
   Advanced reporting and data visualization
   ============================================ */

// ============================================
// Report Generation Functions
// ============================================

/**
 * Generate occupancy report
 */
function generateOccupancyReport(startDate, endDate) {
  const report = {
    type: 'Occupancy Report',
    period: `${startDate} to ${endDate}`,
    totalDays: calculateDaysBetween(startDate, endDate),
    averageOccupancy: 72.4,
    peakOccupancy: 92,
    lowOccupancy: 45,
    totalRoomNights: 3456,
    occupiedRoomNights: 2501,
    vacantRoomNights: 955,
    maintenanceRoomNights: 0
  };
  
  return report;
}

/**
 * Generate revenue report
 */
function generateRevenueReport(startDate, endDate) {
  const report = {
    type: 'Revenue Report',
    period: `${startDate} to ${endDate}`,
    totalRevenue: 48250,
    averageDailyRevenue: 1608.33,
    revenueByRoomType: {
      standard: { count: 24, revenue: 21712.50, percentage: 45 },
      deluxe: { count: 16, revenue: 16887.50, percentage: 35 },
      suite: { count: 8, revenue: 9650, percentage: 20 }
    },
    topGuestCountry: 'United States',
    topBookingSource: 'Direct Booking',
    averageRoomRate: 19.25
  };
  
  return report;
}

/**
 * Generate guest report
 */
function generateGuestReport(startDate, endDate) {
  const report = {
    type: 'Guest Report',
    period: `${startDate} to ${endDate}`,
    totalGuests: 1248,
    newGuests: 392,
    returningGuests: 856,
    averageGuestRating: 4.8,
    totalReviews: 342,
    positiveReviews: 312,
    neutralReviews: 25,
    negativeReviews: 5,
    topCountries: ['United States', 'Canada', 'United Kingdom', 'Germany', 'France'],
    averageStayLength: 3.2
  };
  
  return report;
}

/**
 * Generate maintenance report
 */
function generateMaintenanceReport(startDate, endDate) {
  const report = {
    type: 'Maintenance Report',
    period: `${startDate} to ${endDate}`,
    totalMaintenanceIssues: 24,
    resolvedIssues: 22,
    pendingIssues: 2,
    totalMaintenanceCost: 3450,
    averageCostPerIssue: 143.75,
    issuesByType: {
      hvac: { count: 8, cost: 1200, percentage: 34.8 },
      plumbing: { count: 6, cost: 900, percentage: 26.1 },
      electrical: { count: 4, cost: 600, percentage: 17.4 },
      furniture: { count: 3, cost: 450, percentage: 13 },
      other: { count: 3, cost: 300, percentage: 8.7 }
    },
    averageResolutionTime: 4.5
  };
  
  return report;
}

/**
 * Calculate days between two dates
 */
function calculateDaysBetween(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

// ============================================
// Report Export Functions
// ============================================

/**
 * Export report as CSV
 */
function exportReportAsCSV(reportData, filename = 'report.csv') {
  let csv = 'CheckIn+ System Report\n';
  csv += `Report Type: ${reportData.type}\n`;
  csv += `Period: ${reportData.period}\n\n`;
  
  // Add report data
  Object.keys(reportData).forEach(key => {
    if (typeof reportData[key] === 'object') {
      csv += `\n${key}:\n`;
      Object.keys(reportData[key]).forEach(subKey => {
        csv += `${subKey},${reportData[key][subKey]}\n`;
      });
    } else {
      csv += `${key},${reportData[key]}\n`;
    }
  });
  
  downloadFile(csv, filename, 'text/csv');
}

/**
 * Export report as JSON
 */
function exportReportAsJSON(reportData, filename = 'report.json') {
  const json = JSON.stringify(reportData, null, 2);
  downloadFile(json, filename, 'application/json');
}

/**
 * Download file helper
 */
function downloadFile(content, filename, mimeType) {
  const element = document.createElement('a');
  element.setAttribute('href', `data:${mimeType};charset=utf-8,${encodeURIComponent(content)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

// ============================================
// Chart Rendering Functions
// ============================================

/**
 * Create bar chart
 */
function createBarChart(containerId, data, labels) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  const maxValue = Math.max(...data);
  
  data.forEach((value, index) => {
    const bar = document.createElement('div');
    const percentage = (value / maxValue) * 100;
    
    bar.style.cssText = `
      display: flex;
      align-items: flex-end;
      gap: 0.5rem;
      margin-bottom: 1rem;
    `;
    
    bar.innerHTML = `
      <div style="width: 60px; text-align: right; font-size: 0.75rem; color: var(--text-muted);">
        ${labels[index]}
      </div>
      <div style="flex: 1; height: 40px; background: linear-gradient(180deg, var(--accent-primary), var(--accent-secondary)); border-radius: 4px; position: relative;" title="${value}">
        <div style="position: absolute; right: 0.5rem; top: -1.5rem; font-size: 0.75rem; font-weight: 600; color: var(--text-primary);">${value}%</div>
      </div>
    `;
    
    container.appendChild(bar);
  });
}

/**
 * Create pie chart (CSS-based)
 */
function createPieChart(containerId, data, labels, colors) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const total = data.reduce((a, b) => a + b, 0);
  let cumulativePercentage = 0;
  let gradientStops = [];
  
  data.forEach((value, index) => {
    const percentage = (value / total) * 100;
    const color = colors[index] || `hsl(${index * 60}, 70%, 50%)`;
    
    gradientStops.push(`${color} ${cumulativePercentage}%`);
    gradientStops.push(`${color} ${cumulativePercentage + percentage}%`);
    cumulativePercentage += percentage;
  });
  
  container.style.cssText = `
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: conic-gradient(${gradientStops.join(', ')});
    margin: 0 auto;
  `;
}

// ============================================
// Report Filtering and Sorting
// ============================================

/**
 * Filter report data by criteria
 */
function filterReportData(data, filterCriteria) {
  return data.filter(item => {
    for (let key in filterCriteria) {
      if (item[key] !== filterCriteria[key]) {
        return false;
      }
    }
    return true;
  });
}

/**
 * Sort report data
 */
function sortReportData(data, sortKey, ascending = true) {
  return data.sort((a, b) => {
    if (ascending) {
      return a[sortKey] > b[sortKey] ? 1 : -1;
    } else {
      return a[sortKey] < b[sortKey] ? 1 : -1;
    }
  });
}

// ============================================
// Report Scheduling
// ============================================

/**
 * Schedule automated report generation
 */
function scheduleReportGeneration(reportType, frequency, recipients) {
  const schedule = {
    reportType: reportType,
    frequency: frequency, // 'daily', 'weekly', 'monthly'
    recipients: recipients,
    nextRun: calculateNextRun(frequency),
    isActive: true
  };
  
  // Store in localStorage for persistence
  const schedules = JSON.parse(localStorage.getItem('reportSchedules') || '[]');
  schedules.push(schedule);
  localStorage.setItem('reportSchedules', JSON.stringify(schedules));
  
  return schedule;
}

/**
 * Calculate next run time
 */
function calculateNextRun(frequency) {
  const now = new Date();
  
  switch(frequency) {
    case 'daily':
      now.setDate(now.getDate() + 1);
      break;
    case 'weekly':
      now.setDate(now.getDate() + 7);
      break;
    case 'monthly':
      now.setMonth(now.getMonth() + 1);
      break;
  }
  
  return now.toISOString();
}

// ============================================
// Report Analytics
// ============================================

/**
 * Calculate report statistics
 */
function calculateReportStatistics(data) {
  const stats = {
    total: data.length,
    average: data.reduce((a, b) => a + b, 0) / data.length,
    min: Math.min(...data),
    max: Math.max(...data),
    median: calculateMedian(data),
    standardDeviation: calculateStandardDeviation(data)
  };
  
  return stats;
}

/**
 * Calculate median
 */
function calculateMedian(data) {
  const sorted = [...data].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Calculate standard deviation
 */
function calculateStandardDeviation(data) {
  const avg = data.reduce((a, b) => a + b, 0) / data.length;
  const squareDiffs = data.map(value => Math.pow(value - avg, 2));
  const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / data.length;
  return Math.sqrt(avgSquareDiff);
}

// ============================================
// Report Comparison
// ============================================

/**
 * Compare two reports
 */
function compareReports(report1, report2) {
  const comparison = {
    report1: report1,
    report2: report2,
    differences: {},
    percentageChange: {}
  };
  
  // Compare numeric values
  Object.keys(report1).forEach(key => {
    if (typeof report1[key] === 'number' && typeof report2[key] === 'number') {
      comparison.differences[key] = report2[key] - report1[key];
      comparison.percentageChange[key] = ((report2[key] - report1[key]) / report1[key] * 100).toFixed(2);
    }
  });
  
  return comparison;
}

// ============================================
// Report Initialization
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize report page if present
  if (window.location.pathname.includes('reports.html')) {
    initReportsPage();
  }
});

/**
 * Initialize reports page
 */
function initReportsPage() {
  // Add event listeners to date inputs
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    input.addEventListener('change', function() {
      updateReportPreview();
    });
  });
  
  // Add event listener to report type select
  const reportTypeSelect = document.querySelector('select');
  if (reportTypeSelect) {
    reportTypeSelect.addEventListener('change', function() {
      updateReportPreview();
    });
  }
}

/**
 * Update report preview
 */
function updateReportPreview() {
  const fromDate = document.querySelector('input[type="date"]').value;
  const toDate = document.querySelectorAll('input[type="date"]')[1].value;
  const reportType = document.querySelector('select').value;
  
  if (fromDate && toDate) {
    showNotification(`Updating ${reportType}...`, 'info');
  }
}

// ============================================
// Export functions for external use
// ============================================
window.CheckInPlusReports = {
  generateOccupancyReport,
  generateRevenueReport,
  generateGuestReport,
  generateMaintenanceReport,
  exportReportAsCSV,
  exportReportAsJSON,
  createBarChart,
  createPieChart,
  filterReportData,
  sortReportData,
  scheduleReportGeneration,
  calculateReportStatistics,
  compareReports
};