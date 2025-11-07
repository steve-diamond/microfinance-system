/**
 * Admin Dashboard JavaScript
 * Handles CRUD operations for branches and statistics management
 */

// ========================================
// Global Variables
// ========================================

let branches = [];
let editingBranchId = null;

// Available services list
const availableServices = [
    'Micro Loans',
    'SME Loans',
    'Agricultural Loans',
    'Education Loans',
    'Group Loans',
    'Regular Savings',
    'Fixed Deposits',
    'Children\'s Savings',
    'Retirement Savings',
    'Life Insurance',
    'Health Insurance',
    'Business Insurance',
    'Crop Insurance'
];

// ========================================
// Initialize Admin Dashboard
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Load branches from localStorage
    loadBranches();
    
    // Display statistics
    displayStatistics();
    
    // Display branches table
    displayBranchesTable();
    
    // Setup modal event listeners
    setupModalListeners();
    
    // Setup form submission
    setupFormSubmission();
    
    // Populate services checkboxes
    populateServicesCheckboxes();
});

// ========================================
// Load Branches from LocalStorage
// ========================================

function loadBranches() {
    const storedBranches = localStorage.getItem('branches');
    if (storedBranches) {
        branches = JSON.parse(storedBranches);
    } else {
        branches = [];
    }
}

// ========================================
// Save Branches to LocalStorage
// ========================================

function saveBranches() {
    localStorage.setItem('branches', JSON.stringify(branches));
}

// ========================================
// Display Statistics
// ========================================

function displayStatistics() {
    const stats = calculateStatistics();
    
    document.getElementById('stat-branches').textContent = stats.totalBranches;
    document.getElementById('stat-clients').textContent = stats.activeClients.toLocaleString();
    document.getElementById('stat-loans').textContent = '$' + stats.totalLoans.toLocaleString();
    document.getElementById('stat-deposits').textContent = '$' + stats.totalDeposits.toLocaleString();
}

// ========================================
// Calculate Statistics
// ========================================

function calculateStatistics() {
    // Get stored statistics or use defaults
    const storedStats = localStorage.getItem('statistics');
    let stats;
    
    if (storedStats) {
        stats = JSON.parse(storedStats);
    } else {
        stats = {
            totalClients: 15000,
            loansDispersed: 45000000,
            totalBranches: branches.length,
            successRate: 98
        };
    }
    
    return {
        totalBranches: branches.length,
        activeClients: stats.totalClients || 15000,
        totalLoans: stats.loansDispersed || 45000000,
        totalDeposits: stats.loansDispersed * 0.6 || 27000000 // Estimate deposits as 60% of loans
    };
}

// ========================================
// Display Branches Table
// ========================================

function displayBranchesTable() {
    const tableBody = document.getElementById('branches-table-body');
    
    if (!tableBody) return;
    
    if (branches.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No branches found. Add your first branch!</td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = branches.map(branch => `
        <tr data-branch-id="${branch.id}">
            <td>${branch.id}</td>
            <td><strong>${branch.name}</strong></td>
            <td>${branch.city}, ${branch.state}</td>
            <td>${branch.manager}</td>
            <td>${branch.phone}</td>
            <td class="table-actions">
                <button class="btn btn-primary btn-sm" onclick="editBranch(${branch.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteBranch(${branch.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

// ========================================
// Modal Management
// ========================================

function setupModalListeners() {
    const modal = document.getElementById('branch-modal');
    const addBtn = document.getElementById('add-branch-btn');
    const closeBtn = document.querySelector('.modal-close');
    const cancelBtn = document.getElementById('cancel-btn');
    
    // Open modal for adding new branch
    if (addBtn) {
        addBtn.addEventListener('click', function() {
            openModal();
        });
    }
    
    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
}

// ========================================
// Open Modal
// ========================================

function openModal(branchId = null) {
    const modal = document.getElementById('branch-modal');
    const modalTitle = document.getElementById('modal-title');
    const form = document.getElementById('branch-form');
    
    editingBranchId = branchId;
    
    if (branchId) {
        // Edit mode
        modalTitle.textContent = 'Edit Branch';
        const branch = branches.find(b => b.id === branchId);
        if (branch) {
            populateForm(branch);
        }
    } else {
        // Add mode
        modalTitle.textContent = 'Add New Branch';
        form.reset();
        // Uncheck all service checkboxes
        document.querySelectorAll('.service-checkbox').forEach(cb => cb.checked = false);
    }
    
    modal.classList.add('active');
}

// ========================================
// Close Modal
// ========================================

function closeModal() {
    const modal = document.getElementById('branch-modal');
    const form = document.getElementById('branch-form');
    
    modal.classList.remove('active');
    form.reset();
    editingBranchId = null;
    
    // Clear validation states
    document.querySelectorAll('.form-control').forEach(input => {
        input.classList.remove('error', 'success');
    });
}

// ========================================
// Populate Form with Branch Data
// ========================================

function populateForm(branch) {
    document.getElementById('branch-name').value = branch.name;
    document.getElementById('branch-address').value = branch.address;
    document.getElementById('branch-city').value = branch.city;
    document.getElementById('branch-state').value = branch.state;
    document.getElementById('branch-zip').value = branch.zip;
    document.getElementById('branch-phone').value = branch.phone;
    document.getElementById('branch-email').value = branch.email;
    document.getElementById('branch-manager').value = branch.manager;
    document.getElementById('branch-hours').value = branch.hours;
    
    // Check the appropriate service checkboxes
    document.querySelectorAll('.service-checkbox').forEach(checkbox => {
        checkbox.checked = branch.services.includes(checkbox.value);
    });
}

// ========================================
// Populate Services Checkboxes
// ========================================

function populateServicesCheckboxes() {
    const container = document.getElementById('services-checkboxes');
    if (!container) return;
    
    container.innerHTML = availableServices.map(service => `
        <label class="form-checkbox">
            <input type="checkbox" class="service-checkbox" value="${service}">
            <span>${service}</span>
        </label>
    `).join('');
}

// ========================================
// Setup Form Submission
// ========================================

function setupFormSubmission() {
    const form = document.getElementById('branch-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            saveBranch();
        }
    });
}

// ========================================
// Validate Form
// ========================================

function validateForm() {
    let isValid = true;
    
    // Get form values
    const name = document.getElementById('branch-name');
    const address = document.getElementById('branch-address');
    const city = document.getElementById('branch-city');
    const state = document.getElementById('branch-state');
    const zip = document.getElementById('branch-zip');
    const phone = document.getElementById('branch-phone');
    const email = document.getElementById('branch-email');
    const manager = document.getElementById('branch-manager');
    const hours = document.getElementById('branch-hours');
    
    // Validate name
    if (!validateRequired(name.value)) {
        showError(name, 'Branch name is required');
        isValid = false;
    } else {
        showSuccess(name);
    }
    
    // Validate address
    if (!validateRequired(address.value)) {
        showError(address, 'Address is required');
        isValid = false;
    } else {
        showSuccess(address);
    }
    
    // Validate city
    if (!validateRequired(city.value)) {
        showError(city, 'City is required');
        isValid = false;
    } else {
        showSuccess(city);
    }
    
    // Validate state
    if (!validateRequired(state.value)) {
        showError(state, 'State is required');
        isValid = false;
    } else {
        showSuccess(state);
    }
    
    // Validate zip
    if (!validateRequired(zip.value)) {
        showError(zip, 'ZIP code is required');
        isValid = false;
    } else if (!/^\d{5}$/.test(zip.value)) {
        showError(zip, 'ZIP code must be 5 digits');
        isValid = false;
    } else {
        showSuccess(zip);
    }
    
    // Validate phone
    if (!validateRequired(phone.value)) {
        showError(phone, 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone.value)) {
        showError(phone, 'Invalid phone number format');
        isValid = false;
    } else {
        showSuccess(phone);
    }
    
    // Validate email
    if (!validateRequired(email.value)) {
        showError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showError(email, 'Invalid email format');
        isValid = false;
    } else {
        showSuccess(email);
    }
    
    // Validate manager
    if (!validateRequired(manager.value)) {
        showError(manager, 'Manager name is required');
        isValid = false;
    } else {
        showSuccess(manager);
    }
    
    // Validate hours
    if (!validateRequired(hours.value)) {
        showError(hours, 'Working hours are required');
        isValid = false;
    } else {
        showSuccess(hours);
    }
    
    // Validate at least one service is selected
    const selectedServices = getSelectedServices();
    if (selectedServices.length === 0) {
        alert('Please select at least one service');
        isValid = false;
    }
    
    return isValid;
}

// ========================================
// Get Selected Services
// ========================================

function getSelectedServices() {
    const checkboxes = document.querySelectorAll('.service-checkbox:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

// ========================================
// Save Branch (Add or Update)
// ========================================

function saveBranch() {
    const branchData = {
        name: document.getElementById('branch-name').value,
        address: document.getElementById('branch-address').value,
        city: document.getElementById('branch-city').value,
        state: document.getElementById('branch-state').value,
        zip: document.getElementById('branch-zip').value,
        phone: document.getElementById('branch-phone').value,
        email: document.getElementById('branch-email').value,
        manager: document.getElementById('branch-manager').value,
        hours: document.getElementById('branch-hours').value,
        services: getSelectedServices()
    };
    
    if (editingBranchId) {
        // Update existing branch
        const index = branches.findIndex(b => b.id === editingBranchId);
        if (index !== -1) {
            branches[index] = { ...branches[index], ...branchData };
            showAlert('Branch updated successfully!', 'success');
        }
    } else {
        // Add new branch
        const newId = branches.length > 0 ? Math.max(...branches.map(b => b.id)) + 1 : 1;
        branches.push({ id: newId, ...branchData });
        showAlert('Branch added successfully!', 'success');
    }
    
    // Save to localStorage
    saveBranches();
    
    // Update UI
    displayStatistics();
    displayBranchesTable();
    
    // Close modal
    closeModal();
}

// ========================================
// Edit Branch
// ========================================

function editBranch(branchId) {
    openModal(branchId);
}

// Make function globally accessible
window.editBranch = editBranch;

// ========================================
// Delete Branch
// ========================================

function deleteBranch(branchId) {
    const branch = branches.find(b => b.id === branchId);
    
    if (!branch) return;
    
    const confirmed = confirm(`Are you sure you want to delete "${branch.name}"? This action cannot be undone.`);
    
    if (confirmed) {
        branches = branches.filter(b => b.id !== branchId);
        saveBranches();
        displayStatistics();
        displayBranchesTable();
        showAlert('Branch deleted successfully!', 'success');
    }
}

// Make function globally accessible
window.deleteBranch = deleteBranch;

// ========================================
// Show Alert Message
// ========================================

function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alert-container');
    
    if (!alertContainer) {
        // Create alert container if it doesn't exist
        const container = document.createElement('div');
        container.id = 'alert-container';
        container.style.position = 'fixed';
        container.style.top = '80px';
        container.style.right = '20px';
        container.style.zIndex = '9999';
        container.style.maxWidth = '400px';
        document.body.appendChild(container);
    }
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alert.style.marginBottom = '10px';
    alert.style.animation = 'slideIn 0.3s ease';
    
    const container = document.getElementById('alert-container');
    container.appendChild(alert);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        alert.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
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
`;
document.head.appendChild(style);
