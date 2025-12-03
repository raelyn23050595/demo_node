/**
 * Main application file for demo_node project
 * 
 * This file serves as the entry point for the application.
 * Add your application logic and functions here.
 */

/**
 * A placeholder function that demonstrates basic functionality
 * @param {string} message - The message to display
 * @returns {void}
 */
function greet(message) {
  console.log(`Hello: ${message}`);
}

// Example usage
greet('Welcome to demo_node!');

module.exports = { greet };
