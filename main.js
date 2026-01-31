/**
 * Trust Account Selling Sri Lanka
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initAccountFilters();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.category-card, .account-card, .step-card, .rule-card, .timeline-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

/**
 * Account Filters (for accounts page)
 */
function initAccountFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const accountsGrid = document.querySelector('.accounts-grid');

    if (categoryFilter && accountsGrid) {
        categoryFilter.addEventListener('change', filterAccounts);
    }

    if (priceFilter && accountsGrid) {
        priceFilter.addEventListener('change', filterAccounts);
    }

    function filterAccounts() {
        const category = categoryFilter ? categoryFilter.value : 'all';
        const priceRange = priceFilter ? priceFilter.value : 'all';
        const cards = accountsGrid.querySelectorAll('.account-card');
        let visibleCount = 0;

        cards.forEach(card => {
            const cardCategory = card.dataset.category;
            const cardPrice = parseInt(card.dataset.price) || 0;
            
            let categoryMatch = category === 'all' || cardCategory === category;
            let priceMatch = true;

            if (priceRange !== 'all') {
                const [min, max] = priceRange.split('-').map(v => v === 'plus' ? Infinity : parseInt(v));
                priceMatch = cardPrice >= min && (max === Infinity || cardPrice <= max);
            }

            if (categoryMatch && priceMatch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Update count display
        const countDisplay = document.querySelector('.accounts-count span');
        if (countDisplay) {
            countDisplay.textContent = visibleCount;
        }
    }
}

/**
 * Buy Button Handler
 */
function handleBuyClick(accountId) {
    // Show info modal or alert
    const modal = document.createElement('div');
    modal.className = 'info-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>How to Purchase</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="info-icon">
                    <i class="fas fa-shield-alt"></i>
                </div>
                <h4>Admin-Mediated Purchase</h4>
                <p>To ensure a safe transaction, all purchases are handled directly by our admin team.</p>
                <div class="purchase-steps">
                    <div class="purchase-step">
                        <span class="step-num">1</span>
                        <p>Contact us via the Contact page</p>
                    </div>
                    <div class="purchase-step">
                        <span class="step-num">2</span>
                        <p>Mention Account ID: <strong>#${accountId}</strong></p>
                    </div>
                    <div class="purchase-step">
                        <span class="step-num">3</span>
                        <p>Admin will verify and process your request</p>
                    </div>
                </div>
                <a href="contact.html" class="btn btn-primary">Contact Admin</a>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .info-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
        }
        .modal-content {
            background: white;
            border-radius: 16px;
            max-width: 450px;
            width: 90%;
            position: relative;
            z-index: 1;
            overflow: hidden;
            animation: modalSlideIn 0.3s ease;
        }
        @keyframes modalSlideIn {
            from { transform: translateY(-30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .modal-header {
            background: linear-gradient(135deg, #1a237e, #283593);
            color: white;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .modal-header h3 {
            margin: 0;
            font-size: 1.2rem;
        }
        .modal-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
        }
        .modal-body {
            padding: 30px;
            text-align: center;
        }
        .info-icon {
            width: 70px;
            height: 70px;
            background: linear-gradient(135deg, #2e7d32, #4caf50);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            color: white;
            font-size: 1.8rem;
        }
        .modal-body h4 {
            color: #1a237e;
            margin-bottom: 10px;
        }
        .modal-body > p {
            color: #757575;
            margin-bottom: 24px;
        }
        .purchase-steps {
            text-align: left;
            background: #f5f5f5;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 24px;
        }
        .purchase-step {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 0;
        }
        .step-num {
            width: 28px;
            height: 28px;
            background: #2e7d32;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.85rem;
            font-weight: 600;
            flex-shrink: 0;
        }
        .purchase-step p {
            margin: 0;
            color: #424242;
            font-size: 0.95rem;
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

/**
 * Close Modal
 */
function closeModal() {
    const modal = document.querySelector('.info-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

/**
 * Form Validation (for contact form)
 */
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#e53935';
            
            // Add error message if not exists
            let errorMsg = field.parentElement.querySelector('.error-message');
            if (!errorMsg) {
                errorMsg = document.createElement('span');
                errorMsg.className = 'error-message';
                errorMsg.style.color = '#e53935';
                errorMsg.style.fontSize = '0.85rem';
                errorMsg.style.marginTop = '5px';
                errorMsg.style.display = 'block';
                field.parentElement.appendChild(errorMsg);
            }
            errorMsg.textContent = 'This field is required';
        } else {
            field.style.borderColor = '';
            const errorMsg = field.parentElement.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
        }
    });

    return isValid;
}

/**
 * Copy to Clipboard
 */
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Copied to clipboard!');
        });
    } else {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Copied to clipboard!');
    }
}

/**
 * Show Toast Notification
 */
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #2e7d32;
        color: white;
        padding: 14px 28px;
        border-radius: 50px;
        font-size: 0.95rem;
        z-index: 10000;
        animation: toastSlideUp 0.3s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes toastSlideUp {
            from { transform: translateX(-50%) translateY(20px); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastSlideUp 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add current year to footer copyright
document.addEventListener('DOMContentLoaded', function() {
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(el => {
        el.textContent = new Date().getFullYear();
    });
});
