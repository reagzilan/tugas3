<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Top Gainers -->
    <div class="glass-card p-6">
      <div class="flex items-center gap-2 mb-4">
        <TrendingUp class="w-5 h-5 text-emerald-500" />
        <h3 class="text-lg font-bold text-white">Top Gainers</h3>
      </div>
      <div class="space-y-3">
        <div
          v-for="crypto in topGainers"
          :key="crypto.id"
          class="flex items-center justify-between p-3 bg-dark-card rounded-lg hover:bg-dark-card/70 transition-colors cursor-pointer"
          @click="$emit('select-coin', crypto)"
        >
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center">
              <span class="text-xs font-bold text-emerald-500">{{ crypto.symbol.substring(0, 2) }}</span>
            </div>
            <div>
              <p class="font-medium text-white">{{ crypto.symbol }}</p>
              <p class="text-xs text-gray-400">{{ crypto.name }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="font-medium text-white">{{ formatPrice(crypto.price) }}</p>
            <p class="text-sm font-medium text-emerald-500">+{{ crypto.change24h.toFixed(2) }}%</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Top Losers -->
    <div class="glass-card p-6">
      <div class="flex items-center gap-2 mb-4">
        <TrendingDown class="w-5 h-5 text-red-500" />
        <h3 class="text-lg font-bold text-white">Top Losers</h3>
      </div>
      <div class="space-y-3">
        <div
          v-for="crypto in topLosers"
          :key="crypto.id"
          class="flex items-center justify-between p-3 bg-dark-card rounded-lg hover:bg-dark-card/70 transition-colors cursor-pointer"
          @click="$emit('select-coin', crypto)"
        >
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-red-500/10 rounded-full flex items-center justify-center">
              <span class="text-xs font-bold text-red-500">{{ crypto.symbol.substring(0, 2) }}</span>
            </div>
            <div>
              <p class="font-medium text-white">{{ crypto.symbol }}</p>
              <p class="text-xs text-gray-400">{{ crypto.name }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="font-medium text-white">{{ formatPrice(crypto.price) }}</p>
            <p class="text-sm font-medium text-red-500">{{ crypto.change24h.toFixed(2) }}%</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TrendingUp, TrendingDown } from 'lucide-vue-next'
import { useCryptoStore } from '@/stores/crypto.js'

defineEmits(['select-coin'])

const cryptoStore = useCryptoStore()

const topGainers = computed(() => cryptoStore.topGainers)
const topLosers = computed(() => cryptoStore.topLosers)

const formatPrice = (price) => {
  if (price >= 1) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  } else if (price >= 0.01) {
    return `$${price.toFixed(4)}`
  } else {
    return `$${price.toFixed(6)}`
  }
}
</script>
