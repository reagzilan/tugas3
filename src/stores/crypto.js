import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCryptoStore = defineStore('crypto', () => {
  // State
  const cryptos = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searchQuery = ref('')
  const minPrice = ref('')
  const maxPrice = ref('')
  const sortBy = ref('rank')
  const currentPage = ref(1)
  const itemsPerPage = 20

  // Computed
  const filteredCryptos = computed(() => {
    let filtered = [...cryptos.value]

    // Search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(crypto => 
        crypto.name.toLowerCase().includes(query) ||
        crypto.symbol.toLowerCase().includes(query)
      )
    }

    // Price range filter
    if (minPrice.value) {
      filtered = filtered.filter(crypto => crypto.price >= parseFloat(minPrice.value))
    }
    if (maxPrice.value) {
      filtered = filtered.filter(crypto => crypto.price <= parseFloat(maxPrice.value))
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy.value) {
        case 'rank':
          return a.rank - b.rank
        case 'price':
          return b.price - a.price
        case 'marketCap':
          return b.marketCap - a.marketCap
        case 'volume':
          return b.volume24h - a.volume24h
        case 'change':
          return b.change24h - a.change24h
        default:
          return 0
      }
    })

    return filtered
  })

  const paginatedCryptos = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    const end = start + itemsPerPage
    return filteredCryptos.value.slice(start, end)
  })

  const totalPages = computed(() => {
    return Math.ceil(filteredCryptos.value.length / itemsPerPage)
  })

  const topGainers = computed(() => {
    return [...cryptos.value]
      .sort((a, b) => b.change24h - a.change24h)
      .slice(0, 5)
  })

  const topLosers = computed(() => {
    return [...cryptos.value]
      .sort((a, b) => a.change24h - b.change24h)
      .slice(0, 5)
  })

  const totalMarketCap = computed(() => {
    return cryptos.value.reduce((sum, crypto) => sum + crypto.marketCap, 0)
  })

  const total24hVolume = computed(() => {
    return cryptos.value.reduce((sum, crypto) => sum + crypto.volume24h, 0)
  })

  const btcDominance = computed(() => {
    const btc = cryptos.value.find(c => c.symbol === 'BTC')
    if (!btc || totalMarketCap.value === 0) return 0
    return (btc.marketCap / totalMarketCap.value) * 100
  })

  // Actions
  async function fetchCryptos() {
    loading.value = true
    error.value = null
    try {
      const response = await fetch('https://api.coinlore.net/api/tickers/')
      if (!response.ok) throw new Error('Failed to fetch crypto data')
      
      const data = await response.json()
      cryptos.value = data.data.map(crypto => ({
        id: crypto.id,
        symbol: crypto.symbol,
        name: crypto.name,
        rank: parseInt(crypto.rank),
        price: parseFloat(crypto.price_usd),
        change24h: parseFloat(crypto.percent_change_24h),
        change1h: parseFloat(crypto.percent_change_1h),
        change7d: parseFloat(crypto.percent_change_7d),
        marketCap: parseFloat(crypto.market_cap_usd),
        volume24h: parseFloat(crypto.volume24),
        supply: parseFloat(crypto.csupply),
        totalSupply: parseFloat(crypto.tsupply),
        maxSupply: crypto.msupply ? parseFloat(crypto.msupply) : null
      }))
    } catch (err) {
      error.value = err.message
      console.error('Error fetching cryptos:', err)
    } finally {
      loading.value = false
    }
  }

  function setSearchQuery(query) {
    searchQuery.value = query
    currentPage.value = 1
  }

  function setMinPrice(price) {
    minPrice.value = price
    currentPage.value = 1
  }

  function setMaxPrice(price) {
    maxPrice.value = price
    currentPage.value = 1
  }

  function setSortBy(sort) {
    sortBy.value = sort
    currentPage.value = 1
  }

  function setPage(page) {
    currentPage.value = page
  }

  function resetFilters() {
    searchQuery.value = ''
    minPrice.value = ''
    maxPrice.value = ''
    sortBy.value = 'rank'
    currentPage.value = 1
  }

  return {
    // State
    cryptos,
    loading,
    error,
    searchQuery,
    minPrice,
    maxPrice,
    sortBy,
    currentPage,
    itemsPerPage,
    // Computed
    filteredCryptos,
    paginatedCryptos,
    totalPages,
    topGainers,
    topLosers,
    totalMarketCap,
    total24hVolume,
    btcDominance,
    // Actions
    fetchCryptos,
    setSearchQuery,
    setMinPrice,
    setMaxPrice,
    setSortBy,
    setPage,
    resetFilters
  }
})
