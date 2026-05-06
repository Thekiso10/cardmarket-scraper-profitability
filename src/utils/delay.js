/**
 * Retardo aleatorio
 */
const delay = (ms) => new Promise(res => setTimeout(res, ms + Math.random() * 500));

module.exports = delay;
