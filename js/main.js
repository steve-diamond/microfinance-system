/**
 * Main JavaScript file for Microfinance System
 * Handles navigation, counter animations, and common functionality
 */

// ========================================
// Mobile Navigation Toggle
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Set active nav link based on current page
    setActiveNavLink();
    
    // Initialize sample data if not exists
    initializeSampleData();
    
    // Load branch preview on homepage
    if (document.getElementById('branch-preview')) {
        loadBranchPreview();
    }
    
    // Animate statistics counters on homepage
    if (document.querySelector('.stats-section')) {
        animateCounters();
    }
});

// ========================================
// Set Active Navigation Link
// ========================================

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========================================
// Initialize Sample Data
// ========================================

function initializeSampleData() {
    // Check if data already exists
    if (!localStorage.getItem('branches')) {
        const sampleBranches = [
            {
                id: 1,
                name: 'New York Main Branch',
                address: '123 Wall Street',
                city: 'New York',
                state: 'NY',
                zip: '10005',
                phone: '(212) 555-0100',
                email: 'newyork@microfinance.com',
                manager: 'John Anderson',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 9:00 AM - 1:00 PM',
                services: ['Micro Loans', 'SME Loans', 'Regular Savings', 'Fixed Deposits', 'Life Insurance']
            },
            {
                id: 2,
                name: 'Los Angeles Branch',
                address: '456 Sunset Boulevard',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90028',
                phone: '(323) 555-0200',
                email: 'losangeles@microfinance.com',
                manager: 'Sarah Martinez',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 10:00 AM - 2:00 PM',
                services: ['Micro Loans', 'Agricultural Loans', 'Regular Savings', 'Children\'s Savings', 'Health Insurance']
            },
            {
                id: 3,
                name: 'Chicago Branch',
                address: '789 Michigan Avenue',
                city: 'Chicago',
                state: 'IL',
                zip: '60611',
                phone: '(312) 555-0300',
                email: 'chicago@microfinance.com',
                manager: 'Michael Johnson',
                hours: 'Mon-Fri: 8:30 AM - 5:30 PM, Sat: 9:00 AM - 1:00 PM',
                services: ['Micro Loans', 'Education Loans', 'Fixed Deposits', 'Retirement Savings', 'Business Insurance']
            },
            {
                id: 4,
                name: 'Houston Branch',
                address: '321 Main Street',
                city: 'Houston',
                state: 'TX',
                zip: '77002',
                phone: '(713) 555-0400',
                email: 'houston@microfinance.com',
                manager: 'Emily Davis',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 9:00 AM - 12:00 PM',
                services: ['SME Loans', 'Group Loans', 'Regular Savings', 'Fixed Deposits', 'Crop Insurance']
            },
            {
                id: 5,
                name: 'Phoenix Branch',
                address: '654 Central Avenue',
                city: 'Phoenix',
                state: 'AZ',
                zip: '85004',
                phone: '(602) 555-0500',
                email: 'phoenix@microfinance.com',
                manager: 'Robert Wilson',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: Closed',
                services: ['Micro Loans', 'Agricultural Loans', 'Regular Savings', 'Life Insurance', 'Crop Insurance']
            },
            {
                id: 6,
                name: 'Philadelphia Branch',
                address: '987 Market Street',
                city: 'Philadelphia',
                state: 'PA',
                zip: '19107',
                phone: '(215) 555-0600',
                email: 'philadelphia@microfinance.com',
                manager: 'Jennifer Brown',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 9:00 AM - 1:00 PM',
                services: ['Micro Loans', 'Education Loans', 'Children\'s Savings', 'Retirement Savings', 'Health Insurance']
            },
            {
                id: 7,
                name: 'San Antonio Branch',
                address: '147 Commerce Street',
                city: 'San Antonio',
                state: 'TX',
                zip: '78205',
                phone: '(210) 555-0700',
                email: 'sanantonio@microfinance.com',
                manager: 'David Garcia',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 9:00 AM - 12:00 PM',
                services: ['SME Loans', 'Group Loans', 'Fixed Deposits', 'Business Insurance', 'Life Insurance']
            },
            {
                id: 8,
                name: 'San Diego Branch',
                address: '258 Broadway',
                city: 'San Diego',
                state: 'CA',
                zip: '92101',
                phone: '(619) 555-0800',
                email: 'sandiego@microfinance.com',
                manager: 'Lisa Taylor',
                hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 10:00 AM - 2:00 PM',
                services: ['Micro Loans', 'Agricultural Loans', 'Regular Savings', 'Fixed Deposits', 'Crop Insurance']
            }
        ];
        
        localStorage.setItem('branches', JSON.stringify(sampleBranches));
    }
    
    // Initialize statistics if not exists
    if (!localStorage.getItem('statistics')) {
        const statistics = {
            totalClients: 15000,
            loansDispersed: 45000000,
            totalBranches: 8,
            successRate: 98
        };
        localStorage.setItem('statistics', JSON.stringify(statistics));
    }
}

// ========================================
// Load Branch Preview (Homepage)
// ========================================

function loadBranchPreview() {
    const branchPreviewContainer = document.getElementById('branch-preview');
    if (!branchPreviewContainer) return;
    
    const branches = JSON.parse(localStorage.getItem('branches')) || [];
    const previewBranches = branches.slice(0, 3); // Get first 3 branches
    
    if (previewBranches.length === 0) {
        branchPreviewContainer.innerHTML = '<p class="text-center text-muted">No branches available.</p>';
        return;
    }
    
    branchPreviewContainer.innerHTML = previewBranches.map(branch => `
        <div class="branch-card">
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
                    <span>${branch.phone}</span>
                </div>
                <div class="branch-detail-item">
                    <span class="branch-detail-icon">✉️</span>
                    <span>${branch.email}</span>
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
                <strong>Services:</strong><br>
                ${branch.services.map(service => `<span class="service-tag">${service}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

// ========================================
// Animated Counter
// ========================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const increment = target / speed;
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// ========================================
// Form Validation Helper Functions
// ========================================

/**
 * Validate email format
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

/**
 * Validate phone format
 */
function validatePhone(phone) {
    const re = /^[\d\s\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

/**
 * Validate required field
 */
function validateRequired(value) {
    return value.trim() !== '';
}

/**
 * Show error on form field
 */
function showError(input, message) {
    const formGroup = input.parentElement;
    input.classList.add('error');
    input.classList.remove('success');
    
    let errorElement = formGroup.querySelector('.form-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        formGroup.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

/**
 * Show success on form field
 */
function showSuccess(input) {
    const formGroup = input.parentElement;
    input.classList.add('success');
    input.classList.remove('error');
    
    const errorElement = formGroup.querySelector('.form-error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

/**
 * Clear validation state
 */
function clearValidation(input) {
    const formGroup = input.parentElement;
    input.classList.remove('error', 'success');
    
    const errorElement = formGroup.querySelector('.form-error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#!') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// Export Functions for Use in Other Files
// ========================================

// Make validation functions globally available
window.validateEmail = validateEmail;
window.validatePhone = validatePhone;
window.validateRequired = validateRequired;
window.showError = showError;
window.showSuccess = showSuccess;
window.clearValidation = clearValidation;
