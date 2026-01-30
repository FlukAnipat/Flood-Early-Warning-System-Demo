// Mock News API Service
// Simulates fetching news data from an API

import { NEWS_DATA } from '../data/mockData';

// Simulate network delay
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch all news items (simulated API call)
 * @returns {Promise<Array>} Array of news items
 */
export const fetchNews = async () => {
  await simulateDelay(500); // Simulate 500ms network delay
  return [...NEWS_DATA];
};

/**
 * Fetch latest news items (simulated API call)
 * @param {number} limit - Number of items to fetch
 * @returns {Promise<Array>} Array of latest news items
 */
export const fetchLatestNews = async (limit = 3) => {
  await simulateDelay(300);
  return NEWS_DATA.slice(0, limit);
};

/**
 * Fetch news by ID (simulated API call)
 * @param {number} id - News item ID
 * @returns {Promise<Object|null>} News item or null if not found
 */
export const fetchNewsById = async (id) => {
  await simulateDelay(200);
  return NEWS_DATA.find(news => news.id === id) || null;
};

/**
 * Get unread news count (simulated)
 * @returns {Promise<number>} Number of unread news
 */
export const getUnreadNewsCount = async () => {
  await simulateDelay(100);
  return NEWS_DATA.length; // All news are "unread" in this mock
};
