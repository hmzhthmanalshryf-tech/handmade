/**
 * Main JavaScript File
 * Handles state management, UI logic, language switching, and the shopping cart.
 */

const AppState = {
    lang: localStorage.getItem('appLang') || 'ar', // Default 'ar'
    cart: JSON.parse(localStorage.getItem('appCart')) || [],
    wishlist: JSON.parse(localStorage.getItem('appWishlist')) || []
};

// ==========================================
// 1. Language & Translation Management
// ==========================================
function initLanguage() {
    setLanguage(AppState.lang);

    // Add event listener to language toggle button (if exists on page)
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const newLang = AppState.lang === 'ar' ? 'en' : 'ar';
            setLanguage(newLang);
        });
    }
}

function setLanguage(lang) {
    AppState.lang = lang;
    localStorage.setItem('appLang', lang);

    // Update HTML dir attribute
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);

    // Update Body class for specific font and layout overrides
    if (lang === 'ar') {
        document.body.classList.remove('lang-en');
        document.body.classList.add('lang-ar');
    } else {
        document.body.classList.remove('lang-ar');
        document.body.classList.add('lang-en');
    }

    // Update text content with data-i18n
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    elementsToTranslate.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (appTranslations[lang] && appTranslations[lang][key]) {
            // For inputs with placeholder vs normal text
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = appTranslations[lang][key];
            } else {
                el.textContent = appTranslations[lang][key];
            }
        }
    });

    // Re-render any dynamic components dependent on language
    updateCartCounter();
    // Dispatch custom event if any specific page modules need to re-render
    const event = new CustomEvent('langChanged', { detail: lang });
    window.dispatchEvent(event);

    // Update Lang button text
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }
}

// Get localized text dynamically
function getLangText(key) {
    return appTranslations[AppState.lang][key] || key;
}

// Get product localized property
function getProductLocal(product, prop) {
    if (product[prop] && product[prop][AppState.lang]) {
        return product[prop][AppState.lang];
    }
    return '';
}

// ==========================================
// 2. Cart & Wishlist Management
// ==========================================

function initCart() {
    updateCartCounter();
}

function addToCart(productId, quantity = 1) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingItem = AppState.cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        AppState.cart.push({ ...product, quantity });
    }

    saveCart();
    updateCartCounter();
    showToast(getLangText('toast_added'));
}

function removeFromCart(productId) {
    AppState.cart = AppState.cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCounter();
    showToast(getLangText('toast_removed'));

    // Trigger event for cart page to re-render
    window.dispatchEvent(new Event('cartUpdated'));
}

function updateCartQuantity(productId, quantity) {
    const item = AppState.cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartCounter();
            window.dispatchEvent(new Event('cartUpdated'));
        }
    }
}

function saveCart() {
    localStorage.setItem('appCart', JSON.stringify(AppState.cart));
}

function getCartTotal() {
    return AppState.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartCounter() {
    const counterBadge = document.querySelector('.cart-counter');
    if (counterBadge) {
        const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
        counterBadge.textContent = totalItems;
        if (totalItems > 0) {
            counterBadge.classList.add('has-items');
        } else {
            counterBadge.classList.remove('has-items');
        }
    }
}

// Wishlist Logic
function toggleWishlist(productId, btnElement) {
    const isWishlisted = AppState.wishlist.includes(productId);

    if (isWishlisted) {
        AppState.wishlist = AppState.wishlist.filter(id => id !== productId);
        if (btnElement) btnElement.classList.remove('active');
    } else {
        AppState.wishlist.push(productId);
        if (btnElement) {
            btnElement.classList.add('active');
            // Animate
            btnElement.style.transform = 'scale(1.2)';
            setTimeout(() => btnElement.style.transform = 'scale(1)', 200);
        }
        // Requirement says: add to cart directly on heart click.
        addToCart(productId, 1);
    }

    localStorage.setItem('appWishlist', JSON.stringify(AppState.wishlist));
}

// ==========================================
// 3. UI Helpers & Toast Notifications
// ==========================================

function showToast(message) {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="fa-solid fa-check-circle"></i>
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Navbar Scroll Effect
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mobile Menu
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }
}

// Format Price
function formatPrice(price) {
    return `${price.toFixed(2)} ${getLangText('currency')}`;
}

// DOM Ready initialization
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initCart();
    initNavbar();
});
