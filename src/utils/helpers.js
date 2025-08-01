// utils/helpers.js - Helper functions สำหรับแอปพลิเคชัน

import { WEIGHT_OPTIONS, PIECE_PRICING, ORDER_STATUSES, TRACKING_STATUSES } from './constants';

// Date formatting functions
export function formatDate(dateString) {
    if (!dateString) return '-';

    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

export function formatDateTime(dateString) {
    if (!dateString) return '-';

    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Price calculation functions
export function calculateWeightPrice(weight) {
    if (weight <= 0) return 0;

    // Find the closest weight option
    const option = WEIGHT_OPTIONS.find(opt => weight <= opt.weight);
    if (option) return option.price;

    // For weights over 5kg, charge 60 baht per kg
    return Math.ceil(weight * 60);
}

export function calculatePiecePrice(selectedItems) {
    let total = 0;
    for (const [itemId, count] of Object.entries(selectedItems)) {
        total += (PIECE_PRICING[itemId] || 0) * count;
    }
    return total;
}

// Status badge rendering
export function renderStatusBadge(status, type = 'order') {
    const statusConfig = type === 'tracking' ? TRACKING_STATUSES : ORDER_STATUSES;
    const config = statusConfig[status] || statusConfig['pending'];

    return `
        <span class="px-3 py-1 rounded-full text-sm font-medium ${config.class}">
            ${config.text}
        </span>
    `;
}

// Form validation functions
export function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/[-\s]/g, ''));
}

export function validateRequired(value) {
    return value && value.trim().length > 0;
}

// Card number formatting
export function formatCardNumber(value) {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
        return parts.join(' ');
    } else {
        return v;
    }
}

// Expiry date formatting
export function formatExpiryDate(value) {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
        return v.substring(0, 2) + (v.length > 2 ? '/' + v.substring(2, 4) : '');
    }
    return v;
}

// Generate unique IDs
export function generateOrderId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ORD-2024-${random}`;
}

export function generateTrackingId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `TRK-2024-${random}`;
}

// Local storage helpers
export function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

export function loadFromLocalStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return defaultValue;
    }
}

// DOM manipulation helpers
export function createElement(tag, className = '', innerHTML = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (innerHTML) element.innerHTML = innerHTML;
    return element;
}

export function addClass(element, className) {
    if (element && className) {
        element.classList.add(className);
    }
}

export function removeClass(element, className) {
    if (element && className) {
        element.classList.remove(className);
    }
}

export function toggleClass(element, className) {
    if (element && className) {
        element.classList.toggle(className);
    }
}

// Event handling helpers
export function debounce(func, wait) {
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

export function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Array helpers
export function groupBy(array, key) {
    return array.reduce((result, item) => {
        (result[item[key]] = result[item[key]] || []).push(item);
        return result;
    }, {});
}

export function sortBy(array, key, direction = 'asc') {
    return [...array].sort((a, b) => {
        if (direction === 'asc') {
            return a[key] > b[key] ? 1 : -1;
        } else {
            return a[key] < b[key] ? 1 : -1;
        }
    });
}

// Animation helpers
export function fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.display = 'block';

    let start = null;
    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        const opacity = Math.min(progress / duration, 1);

        element.style.opacity = opacity;

        if (progress < duration) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

export function fadeOut(element, duration = 300) {
    let start = null;
    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        const opacity = Math.max(1 - (progress / duration), 0);

        element.style.opacity = opacity;

        if (progress < duration) {
            requestAnimationFrame(animate);
        } else {
            element.style.display = 'none';
        }
    }

    requestAnimationFrame(animate);
}