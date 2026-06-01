<template>
  <div class="glass-card">
    <!-- Desktop Table View -->
    <div class="hidden lg:block overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-dark">
            <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Rank</th>
            <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Coin</th>
            <th class="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Price</th>
            <th class="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">24h Change</th>
            <th class="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Market Cap</th>
            <th class="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Volume</th>
            <th class="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Supply</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-dark">
          <tr
            v-for="crypto in paginatedCryptos"
            :key="crypto.id"
            class="hover:bg-dark-card/50 transition-colors cursor-pointer"
            @click="$emit('select-coin', crypto)"
          >
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{{ crypto.rank }}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center">
                  <span class="text-xs font-bold text-emerald-500">{{ crypto.symbol.substring(0, 2) }}</span>
                </div>
                <div>
                  <p class="font-medium text-white">{{ crypto.symbol }}</p>
                  <p class="text-xs text-gray-400">{{ crypto.name }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-white">
              {{ formatPrice(crypto.price) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                :class="crypto.change24h >= 0 ? 'text-emerald-500' : 'text-red-500'">
              {{ crypto.change24h >= 0 ? '+' : '' }}{{ crypto.change24h.toFixed(2) }}%
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-400">
              {{ formatCurrency(crypto.marketCap) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-400">
              {{ formatCurrency(crypto.volume24h) }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-400">
              {{ formatSupply(crypto.supply) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile Card View -->
    <div class="lg:hidden divide-y divide-dark">
      <div
        v-for="crypto in paginatedCryptos"
        :key="crypto.id"
        class="p-4 hover:bg-dark-card/50 transition-colors cursor-pointer"
        @click="$emit('select-coin', crypto)"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center">
              <span class="text-sm font-bold text-emerald-500">{{ crypto.symbol.substring(0, 2) }}</span>
            </div>
            <div>
              <p class="font-medium text-white">{{ crypto.symbol }}</p>
              <p class="text-xs text-gray-400">{{ crypto.name }}</p>
            </div>
          </div>
          <span class="text-xs text-gray-400">#{{ crypto.rank }}</span>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <p class="text-xs text-gray-400 mb-1">Price</p>
            <p class="font-medium text-white">{{ formatPrice(crypto.price) }}</p>
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-400 mb-1">24h Change</p>
            <p class="font-medium" :class="crypto.change24h >= 0 ? 'text-emerald-500' : 'text-red-500'">
              {{ crypto.change24h >= 0 ? '+' : '' }}{{ crypto.change24h.toFixed(2) }}%
            </p>
          </div>
          <div>
            <p class="text-xs text-gray-400 mb-1">Market Cap</p>
            <p class="text-sm text-white">{{ formatCurrency(crypto.marketCap) }}</p>
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-400 mb-1">Volume</p>
            <p class="text-sm text-white">{{ formatCurrency(crypto.volume24h) }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="px-6 py-4 border-t border-dark flex items-center justify-between">
      <div class="text-sm text-gray-400">
        Showing {{ ((currentPage - 1) * itemsPerPage) + 1 }} to {{ Math.min(currentPage * itemsPerPage, totalItems) }} of {{ totalItems }} coins
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="goToPage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="px-3 py-2 rounded-lg bg-dark-card text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-card/70 transition-colors"
        >
          <ChevronLeft class="w-4 h-4" />
        </button>
        <div class="flex items-center gap-1">
          <button
            v-for="page in visiblePages"
            :key="page"
            @click="goToPage(page)"
            class="px-3 py-2 rounded-lg transition-colors"
            :class="page === currentPage ? 'bg-emerald-500 text-white' : 'bg-dark-card text-gray-400 hover:bg-dark-card/70'"
          >
            {{ page }}
          </button>
        </div>
        <button
          @click="goToPage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="px-3 py-2 rounded-lg bg-dark-card text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-card/70 transition-colors"
        >
          <ChevronRight class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useCryptoStore } from '../../stores/crypto'

defineEmits(['select-coin'])

const cryptoStore = useCryptoStore()

const paginatedCryptos = computed(() => cryptoStore.paginatedCryptos)
const currentPage = computed(() => cryptoStore.currentPage)
const totalPages = computed(() => cryptoStore.totalPages)
const itemsPerPage = computed(() => cryptoStore.itemsPerPage)
const totalItems = computed(() => cryptoStore.filteredCryptos.length)

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    cryptoStore.setPage(page)
  }
}

const formatPrice = (price) => {
  if (price >= 1) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  } else if (price >= 0.01) {
    return `$${price.toFixed(4)}`
  } else {
    return `$${price.toFixed(6)}`
  }
}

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

const formatSupply = (supply) => {
  if (supply >= 1e9) {
    return `${(supply / 1e9).toFixed(2)}B`
  } else if (supply >= 1e6) {
    return `${(supply / 1e6).toFixed(2)}M`
  }
  return supply.toLocaleString()
}
</script>
