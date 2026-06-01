<template>
  <header class="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-dark-secondary/80 backdrop-blur-xl border-b border-dark z-30">
    <div class="h-full px-6 flex items-center justify-between gap-4">
      <!-- Search Bar -->
      <div class="flex-1 max-w-xl">
        <div class="relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            :value="searchQuery"
            @input="handleSearch"
            placeholder="Search cryptocurrencies..."
            class="w-full pl-10 pr-4 py-2 bg-dark-card border border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>
      
      <!-- Right Actions -->
      <div class="flex items-center gap-3">
        <!-- Refresh Button -->
        <button
          @click="refreshData"
          :disabled="loading"
          class="p-2 rounded-lg hover:bg-dark-card transition-colors"
          :class="loading ? 'opacity-50 cursor-not-allowed' : ''"
        >
          <RefreshCw class="w-5 h-5 text-gray-400" :class="loading ? 'animate-spin' : ''" />
        </button>
        
        <!-- User Profile -->
        <div class="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
          <User class="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { Search, RefreshCw, User } from 'lucide-vue-next'
import { useCryptoStore } from '../../stores/crypto'

const cryptoStore = useCryptoStore()

const searchQuery = computed(() => cryptoStore.searchQuery)
const loading = computed(() => cryptoStore.loading)

const handleSearch = (event) => {
  cryptoStore.setSearchQuery(event.target.value)
}

const refreshData = () => {
  cryptoStore.fetchCryptos()
}
</script>
