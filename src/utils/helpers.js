/**
 * Formats price to Indian Rupee format
 * @param {number} amount - Amount to format
 * @returns {string} Formatted price string with ₹ symbol
 */
export const formatPrice = (amount) => {
    return `₹${amount.toFixed(0)}`;
};

/**
 * Calculates tax for given amount
 * @param {number} amount - Base amount
 * @param {number} taxRate - Tax rate (default 0.05 for 5%)
 * @returns {number} Tax amount
 */
export const calculateTax = (amount, taxRate = 0.05) => {
    return Math.round(amount * taxRate);
};

/**
 * Calculates grand total including tax and service charge
 * @param {number} subtotal - Cart subtotal
 * @param {number} serviceCharge - Service charge amount
 * @returns {object} Object containing tax, service charge, and grand total
 */
export const calculateTotal = (subtotal, serviceCharge = 20) => {
    const tax = calculateTax(subtotal);
    const grandTotal = subtotal + tax + serviceCharge;

    return {
        tax,
        serviceCharge,
        grandTotal
    };
};

/**
 * Generates unique order ID
 * @returns {string} Order ID in format ORD12345678
 */
export const generateOrderId = () => {
    return 'ORD' + Date.now().toString().slice(-8);
};

/**
 * Truncates text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text with ellipsis if needed
 */
export const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
};
