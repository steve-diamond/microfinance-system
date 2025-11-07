/**
 * Branches Page JavaScript
 * Handles branch listing, search, and filtering functionality
 */

// ========================================
// Global Variables
// ========================================

let allBranches = [];
let filteredBranches = [];

// ========================================
// Initialize Branches Page
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Load branches from localStorage
    loadBranches();
    
    // Display all branches initially
    displayBranches(allBranches);
    
    // Setup search functionality
    setupSearch();
    
    // Setup filter functionality
    setupFilters();
});

// ========================================
// Load Branches from LocalStorage
// ========================================

function loadBranches() {
    const storedBranches = localStorage.getItem('branches');
    if (storedBranches) {
        allBranches = JSON.parse(storedBranches);
        filteredBranches = [...allBranches];
    } else {
        allBranches = [];
        filteredBranches = [];
    }
}

// ========================================
// Display Branches
// ========================================

function displayBranches(branches) {
    const branchesContainer = document.getElementById('branches-container');
    
    if (!branchesContainer) return;
    
    if (branches.length === 0) {
        branchesContainer.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1;">
                <p class="text-muted">No branches found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    branchesContainer.innerHTML = branches.map(branch => createBranchCard(branch)).join('');
}

// ========================================
// Create Branch Card HTML
// ========================================

function createBranchCard(branch) {
    return `
        <div class="branch-card" data-branch-id="${branch.id}">
            <div class="branch-header">
                <div>
                    <h3 class="branch-name">${branch.name}</h3>
                    <p class="branch-city">${branch.city}, ${branch.state}</p>
                </div>
            </div>
            
            <div class="branch-details">
                <div class="branch-detail-item">
                    <span class="branch-detail-icon">📍</span>
                    <span>${branch.address}, ${branch.city}, ${branch.state} ${branch.zip}</span>
                </div>
                <div class="branch-detail-item">
                    <span class="branch-detail-icon">📞</span>
                    <span><a href="tel:${branch.phone.replace(/\D/g, '')}">${branch.phone}</a></span>
                </div>
                <div class="branch-detail-item">
                    <span class="branch-detail-icon">✉️</span>
                    <span><a href="mailto:${branch.email}">${branch.email}</a></span>
                </div>
                <div class="branch-detail-item">
                    <span class="branch-detail-icon">👤</span>
                    <span>Manager: ${branch.manager}</span>
                </div>
                <div class="branch-detail-item">
                    <span class="branch-detail-icon">🕐</span>
                    <span>${branch.hours}</span>
                </div>
            </div>
            
            <div class="branch-services">
                <strong>Available Services:</strong><br>
                ${branch.services.map(service => `<span class="service-tag">${service}</span>`).join('')}
            </div>
            
            <div class="card-footer" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #ecf0f1;">
                <div style="width: 100%; height: 150px; background: linear-gradient(135deg, #3498db 0%, #2c3e50 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.875rem;">
                    📍 Map View (${branch.city})
                </div>
            </div>
        </div>
    `;
}

// ========================================
// Setup Search Functionality
// ========================================

function setupSearch() {
    const searchInput = document.getElementById('branch-search');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase().trim();
        performSearch(searchTerm);
    });
}

// ========================================
// Perform Search
// ========================================

function performSearch(searchTerm) {
    if (searchTerm === '') {
        filteredBranches = [...allBranches];
    } else {
        filteredBranches = allBranches.filter(branch => {
            return branch.name.toLowerCase().includes(searchTerm) ||
                   branch.city.toLowerCase().includes(searchTerm) ||
                   branch.state.toLowerCase().includes(searchTerm) ||
                   branch.address.toLowerCase().includes(searchTerm) ||
                   branch.manager.toLowerCase().includes(searchTerm);
        });
    }
    
    // Apply any active service filters
    applyServiceFilters();
}

// ========================================
// Setup Filter Functionality
// ========================================

function setupFilters() {
    // Get all unique services
    const allServices = new Set();
    allBranches.forEach(branch => {
        branch.services.forEach(service => allServices.add(service));
    });
    
    // Create filter checkboxes
    const filterContainer = document.getElementById('service-filters');
    if (!filterContainer) return;
    
    const sortedServices = Array.from(allServices).sort();
    
    filterContainer.innerHTML = sortedServices.map(service => `
        <label class="form-checkbox">
            <input type="checkbox" class="service-filter" value="${service}">
            <span>${service}</span>
        </label>
    `).join('');
    
    // Add event listeners to checkboxes
    const checkboxes = filterContainer.querySelectorAll('.service-filter');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', applyServiceFilters);
    });
}

// ========================================
// Apply Service Filters
// ========================================

function applyServiceFilters() {
    const checkboxes = document.querySelectorAll('.service-filter:checked');
    const selectedServices = Array.from(checkboxes).map(cb => cb.value);
    
    if (selectedServices.length === 0) {
        // No filters selected, show all filtered branches from search
        displayBranches(filteredBranches);
    } else {
        // Filter branches that have at least one of the selected services
        const filtered = filteredBranches.filter(branch => {
            return selectedServices.some(service => branch.services.includes(service));
        });
        displayBranches(filtered);
    }
    
    // Update results count
    updateResultsCount();
}

// ========================================
// Update Results Count
// ========================================

function updateResultsCount() {
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        const displayedBranches = document.querySelectorAll('.branch-card').length;
        resultsCount.textContent = `Showing ${displayedBranches} of ${allBranches.length} branches`;
    }
}

// ========================================
// Clear All Filters
// ========================================

function clearAllFilters() {
    // Clear search
    const searchInput = document.getElementById('branch-search');
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Uncheck all service filters
    const checkboxes = document.querySelectorAll('.service-filter');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Reset to show all branches
    filteredBranches = [...allBranches];
    displayBranches(allBranches);
    updateResultsCount();
}

// Add clear filters button if it exists
document.addEventListener('DOMContentLoaded', function() {
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllFilters);
    }
});
