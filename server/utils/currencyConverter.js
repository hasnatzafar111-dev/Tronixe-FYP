/**
 * Currency Conversion Utility
 * Converts USD prices to PKR (Pakistani Rupees)
 * Database stores prices in USD, but frontend expects PKR
 */

const USD_TO_PKR_RATE = 278;

/**
 * Convert a single price from USD to PKR
 * @param {number} priceUSD - Price in USD
 * @returns {number} - Price in PKR (rounded to integer)
 */
export const convertPriceToPKR = (priceUSD) => {
  if (priceUSD === null || priceUSD === undefined || isNaN(priceUSD)) {
    return 0;
  }
  return Math.round(priceUSD * USD_TO_PKR_RATE);
};

/**
 * Convert product object prices from USD to PKR
 * @param {object} product - Product object with price field
 * @returns {object} - Product object with converted price
 */
export const convertProductToPKR = (product) => {
  if (!product) return product;
  
  return {
    ...product,
    price: convertPriceToPKR(product.price)
  };
};

/**
 * Convert array of products from USD to PKR
 * @param {array} products - Array of product objects
 * @returns {array} - Array of products with converted prices
 */
export const convertProductsToPKR = (products) => {
  if (!Array.isArray(products)) return products;
  
  return products.map(product => convertProductToPKR(product));
};

/**
 * Convert order item prices from USD to PKR
 * @param {object} orderItem - Order item object with price field
 * @returns {object} - Order item with converted price
 */
export const convertOrderItemToPKR = (orderItem) => {
  if (!orderItem) return orderItem;
  
  return {
    ...orderItem,
    price: convertPriceToPKR(orderItem.price)
  };
};

/**
 * Convert array of order items from USD to PKR
 * @param {array} orderItems - Array of order item objects
 * @returns {array} - Array of order items with converted prices
 */
export const convertOrderItemsToPKR = (orderItems) => {
  if (!Array.isArray(orderItems)) return orderItems;
  
  return orderItems.map(item => convertOrderItemToPKR(item));
};

/**
 * Convert order total price from USD to PKR
 * @param {object} order - Order object with total_price field
 * @returns {object} - Order with converted total_price
 */
export const convertOrderToPKR = (order) => {
  if (!order) return order;
  
  return {
    ...order,
    total_price: convertPriceToPKR(order.total_price),
    tax_price: convertPriceToPKR(order.tax_price),
    shipping_price: convertPriceToPKR(order.shipping_price)
  };
};
