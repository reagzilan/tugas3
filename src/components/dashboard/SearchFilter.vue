<template>
  <div class="glass-card p-4">
    <div class="flex flex-col md:flex-row gap-4 items-end">
      <!-- Price Range Filters -->
      <div class="flex-1 grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs text-gray-400 mb-2">Min Price</label>
          <input
            type="number"
            :value="minPrice"
            @input="handleMinPrice"
            placeholder="$0"
            class="w-full px-3 py-2 bg-dark-card border border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
        <div>
          <label class="block text-xs text-gray-400 mb-2">Max Price</label>
          <input
            type="number"
            :value="maxPrice"
            @input="handleMaxPrice"
            placeholder="$∞"
            class="w-full px-3 py-2 bg-dark-card border border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      <!-- Sort Dropdown -->
      <div class="flex-1">
        <label class="block text-xs text-gray-400 mb-2">Sort By</label>
        <select
          :value="sortBy"
          @change="handleSort"
          class="w-full px-3 py-2 bg-dark-card border border-dark rounded-lg text-white focus:outline-none focus:border-emerald-500 transition-colors"
        >
          <option value="rank">Rank</option>
          <option value="price">Price (High to Low)</option>
          <option value="marketCap">Market Cap</option>
          <option value="volume">Volume</option>
          <option value="change">24h Change</option>
        </select>
      </div>

      <!-- Reset Button -->
      <button
        @click="handleReset"
        class="px-4 py-2 bg-dark-card border border-dark rounded-lg text-gray-400 hover:text-white hover:border-emerald-500 transition-colors flex items-center gap-2"
      >
        <RotateCcw class="w-4 h-4" />
        <span class="hidden md:inline">Reset</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RotateCcw } from 'lucide-vue-next'
import { useCryptoStore } from '@/stores/crypto.js'

const cryptoStore = useCryptoStore()

const minPrice = computed(() => cryptoStore.minPrice)
const maxPrice = computed(() => cryptoStore.maxPrice)
const sortBy = computed(() => cryptoStore.sortBy)

const handleMinPrice = (event) => {
  cryptoStore.setMinPrice(event.target.value)
}

const handleMaxPrice = (event) => {
  cryptoStore.setMaxPrice(event.target.value)
}

const handleSort = (event) => {
  cryptoStore.setSortBy(event.target.value)
}

const handleReset = () => {
  cryptoStore.resetFilters()
}
</script>
