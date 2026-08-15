// Service layer — every screen (customer site today, Admin Portal in Phase
// 2) should read data through here instead of importing utils/data.js
// directly. Right now each function just resolves the static showcase data;
// swapping to a real backend later means rewriting the bodies below only —
// nothing that calls this module has to change.
//
// Example future implementation:
//   export async function getProducts() {
//     const res = await fetch(`${API_BASE_URL}/products`);
//     if (!res.ok) throw new Error('Failed to load products');
//     return res.json();
//   }

import { BESTSELLERS, CATEGORIES, FRESH, REVIEWS } from '../utils/data';

const SIMULATED_LATENCY = 0;

function resolve(data) {
  return new Promise((res) => setTimeout(() => res(data), SIMULATED_LATENCY));
}

export function getBestSellers() {
  return resolve(BESTSELLERS);
}

export function getCategories() {
  return resolve(CATEGORIES);
}

export function getFreshToday() {
  return resolve(FRESH);
}

export function getReviews() {
  return resolve(REVIEWS);
}

// Phase 2 stubs — wire these to the real backend once it exists.
export function getOrders() {
  return resolve([]);
}

export function getCustomers() {
  return resolve([]);
}
