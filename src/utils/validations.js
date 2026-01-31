/**
 * Validates form input fields
 */

/**
 * Validates table number
 * @param {string|number} tableNumber - Table number to validate
 * @returns {object} Validation result with isValid and error message
 */
export const validateTableNumber = (tableNumber) => {
    if (!tableNumber || tableNumber === '') {
        return { isValid: false, error: 'Table number is required' };
    }

    const num = Number(tableNumber);
    if (isNaN(num) || num < 1) {
        return { isValid: false, error: 'Please enter a valid table number' };
    }

    if (num > 100) {
        return { isValid: false, error: 'Table number cannot exceed 100' };
    }

    return { isValid: true, error: null };
};

/**
 * Validates special instructions length
 * @param {string} instructions - Special instructions text
 * @returns {object} Validation result
 */
export const validateInstructions = (instructions) => {
    if (instructions && instructions.length > 200) {
        return {
            isValid: false,
            error: 'Instructions must be less than 200 characters'
        };
    }

    return { isValid: true, error: null };
};

/**
 * Validates cart before checkout
 * @param {Array} cartItems - Array of cart items
 * @returns {object} Validation result
 */
export const validateCart = (cartItems) => {
    if (!cartItems || cartItems.length === 0) {
        return { isValid: false, error: 'Cart is empty' };
    }

    const hasInvalidQty = cartItems.some(item => !item.qty || item.qty < 1);
    if (hasInvalidQty) {
        return { isValid: false, error: 'Invalid item quantity in cart' };
    }

    return { isValid: true, error: null };
};
