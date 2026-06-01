<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <!-- Total Market Cap -->
    <div class="glass-card p-6 glass-hover cursor-pointer">
      <div class="flex items-center justify-between mb-4">
        <div class="p-3 bg-emerald-500/10 rounded-lg">
          <DollarSign class="w-6 h-6 text-emerald-500" />
        </div>
      </div>
      <div class="space-y-1">
        <p class="text-sm text-gray-400">Total Market Cap</p>
        <p class="text-2xl font-bold text-white">{{ formatCurrency(totalMarketCap) }}</p>
      </div>
    </div>

    <!-- 24h Volume -->
    <div class="glass-card p-6 glass-hover cursor-pointer">
      <div class="flex items-center justify-between mb-4">
        <div class="p-3 bg-blue-500/10 rounded-lg">
          <TrendingUp class="w-6 h-6 text-blue-500" />
        </div>
      </div>
      <div class="space-y-1">
        <p class="text-sm text-gray-400">24h Volume</p>
        <p class="text-2xl font-bold text-white">{{ formatCurrency(total24hVolume) }}</p>
      </div>
    </div>

    <!-- BTC Dominance -->
    <div class="glass-card p-6 glass-hover cursor-pointer">
      <div class="flex items-center justify-between mb-4">
        <div class="p-3 bg-orange-500/10 rounded-lg">
          <Bitcoin class="w-6 h-6 text-orange-500" />
        </div>
      </div>
      <div class="space-y-1">
        <p class="text-sm text-gray-400">BTC Dominance</p>
        <p class="text-2xl font-bold text-white">{{ btcDominance.toFixed(2) }}%</p>
      </div>
    </div>

    <!-- Active Coins -->
    <div class="glass-card p-6 glass-hover cursor-pointer">
      <div class="flex items-center justify-between mb-4">
        <div class="p-3 bg-purple-500/10 rounded-lg">
          <Coins class="w-6 h-6 text-purple-500" />
        </div>
      </div>
      <div class="space-y-1">
        <p class="text-sm text-gray-400">Active Coins</p>
        <p class="text-2xl font-bold text-white">{{ activeCoins }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { DollarSign, TrendingUp, Coins } from 'lucide-vue-next'
import { useCryptoStore } from '../../stores/crypto'

const cryptoStore = useCryptoStore()

const totalMarketCap = computed(() => cryptoStore.totalMarketCap)
const total24hVolume = computed(() => cryptoStore.total24hVolume)
const btcDominance = computed(() => cryptoStore.btcDominance)
const activeCoins = computed(() => cryptoStore.cryptos.length)

const formatCurrency = (value) => {
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(2)}T`
  } else if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(2)}B`
  } else if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(2)}M`
  }
  return `$${value.toFixed(2)}`
}

// Bitcoin icon component (simple SVG)
const Bitcoin = {
  template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z"/></svg>`
}
</script>
