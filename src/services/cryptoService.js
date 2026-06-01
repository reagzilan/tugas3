/**
 * Crypto Service - CoinLore API Integration
 * Fetches real-time cryptocurrency data with auto-refresh capability
 */

const API_BASE_URL = 'https://api.coinlore.net/api';
const REFRESH_INTERVAL = 30000; // 30 seconds

/**
 * Fetch top cryptocurrencies from CoinLore API
 * @param {number} limit - Number of cryptos to fetch (default: 10)
 * @returns {Promise<Array>} Array of crypto data objects
 */
export async function fetchTopCryptos(limit = 10) {
  try {
    const response = await fetch(`${API_BASE_URL}/tickers/`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Return top N cryptos
    return data.data.slice(0, limit).map(crypto => ({
      id: crypto.id,
      symbol: crypto.symbol,
      name: crypto.name,
      rank: crypto.rank,
      price: parseFloat(crypto.price_usd),
      priceFormatted: formatPrice(parseFloat(crypto.price_usd)),
      change24h: parseFloat(crypto.percent_change_24h),
      change1h: parseFloat(crypto.percent_change_1h),
      change7d: parseFloat(crypto.percent_change_7d),
      marketCap: parseFloat(crypto.market_cap_usd),
      marketCapFormatted: formatMarketCap(parseFloat(crypto.market_cap_usd)),
      volume24h: parseFloat(crypto.volume24),
      volume24hFormatted: formatVolume(parseFloat(crypto.volume24)),
      supply: parseFloat(crypto.csupply),
      isPositive: parseFloat(crypto.percent_change_24h) >= 0
    }));
  } catch (error) {
    console.error('Error fetching crypto data:', error);
    throw error;
  }
}

/**
 * Fetch specific cryptocurrency by ID
 * @param {string} id - Crypto ID
 * @returns {Promise<Object>} Crypto data object
 */
export async function fetchCryptoById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/ticker/?id=${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    const crypto = data[0];
    
    return {
      id: crypto.id,
      symbol: crypto.symbol,
      name: crypto.name,
      rank: crypto.rank,
      price: parseFloat(crypto.price_usd),
      priceFormatted: formatPrice(parseFloat(crypto.price_usd)),
      change24h: parseFloat(crypto.percent_change_24h),
      change1h: parseFloat(crypto.percent_change_1h),
      change7d: parseFloat(crypto.percent_change_7d),
      marketCap: parseFloat(crypto.market_cap_usd),
      marketCapFormatted: formatMarketCap(parseFloat(crypto.market_cap_usd)),
      volume24h: parseFloat(crypto.volume24),
      isPositive: parseFloat(crypto.percent_change_24h) >= 0
    };
  } catch (error) {
    console.error(`Error fetching crypto ${id}:`, error);
    throw error;
  }
}

/**
 * Format price with appropriate decimal places
 * @param {number} price - Raw price value
 * @returns {string} Formatted price string
 */
function formatPrice(price) {
  if (price >= 1) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  } else if (price >= 0.01) {
    return `$${price.toFixed(4)}`;
  } else {
    return `$${price.toFixed(6)}`;
  }
}

/**
 * Format market cap with K, M, B, T suffixes
 * @param {number} marketCap - Raw market cap value
 * @returns {string} Formatted market cap string
 */
function formatMarketCap(marketCap) {
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  } else if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  } else if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  } else if (marketCap >= 1e3) {
    return `$${(marketCap / 1e3).toFixed(2)}K`;
  } else {
    return `$${marketCap.toFixed(2)}`;
  }
}

/**
 * Format volume with K, M, B suffixes
 * @param {number} volume - Raw volume value
 * @returns {string} Formatted volume string
 */
function formatVolume(volume) {
  if (volume >= 1e9) {
    return `$${(volume / 1e9).toFixed(2)}B`;
  } else if (volume >= 1e6) {
    return `$${(volume / 1e6).toFixed(2)}M`;
  } else if (volume >= 1e3) {
    return `$${(volume / 1e3).toFixed(2)}K`;
  } else {
    return `$${volume.toFixed(2)}`;
  }
}

/**
 * Auto-refresh manager for crypto data
 * Automatically fetches data at specified intervals
 */
export class CryptoAutoRefresh {
  constructor(callback, interval = REFRESH_INTERVAL) {
    this.callback = callback;
    this.interval = interval;
    this.intervalId = null;
    this.isRunning = false;
  }

  /**
   * Start auto-refresh
   */
  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.intervalId = setInterval(async () => {
      try {
        await this.callback();
      } catch (error) {
        console.error('Auto-refresh error:', error);
      }
    }, this.interval);
  }

  /**
   * Stop auto-refresh
   */
  stop() {
    if (!this.isRunning) return;
    
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Update refresh interval
   * @param {number} newInterval - New interval in milliseconds
   */
  updateInterval(newInterval) {
    this.interval = newInterval;
    if (this.isRunning) {
      this.stop();
      this.start();
    }
  }
}

/**
 * Generate mock historical data for charts
 * (CoinLore doesn't provide historical data, so we generate mock data)
 * @param {number} currentPrice - Current price
 * @param {number} change24h - 24h percentage change
 * @param {number} points - Number of data points
 * @returns {Array} Array of {time, price} objects
 */
export function generateMockChartData(currentPrice, change24h, points = 24) {
  const data = [];
  const now = Date.now();
  const hourInMs = 60 * 60 * 1000;
  
  // Calculate starting price based on 24h change
  const startPrice = currentPrice / (1 + change24h / 100);
  
  for (let i = 0; i < points; i++) {
    const time = now - (points - i) * hourInMs;
    const progress = i / (points - 1);
    
    // Add some randomness to make it look realistic
    const randomFactor = 1 + (Math.random() - 0.5) * 0.02; // ±1% random variation
    const price = startPrice + (currentPrice - startPrice) * progress * randomFactor;
    
    data.push({
      time: new Date(time),
      price: price
    });
  }
  
  return data;
}
