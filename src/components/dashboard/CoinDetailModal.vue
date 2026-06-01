<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="close">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
        
        <!-- Modal Content -->
        <div class="relative w-full max-w-2xl bg-dark-secondary border border-dark rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
          <!-- Header -->
          <div class="sticky top-0 bg-dark-secondary border-b border-dark p-6 flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center">
                <span class="text-lg font-bold text-emerald-500">{{ coin?.symbol?.substring(0, 2) }}</span>
              </div>
              <div>
                <h2 class="text-2xl font-bold text-white">{{ coin?.name }}</h2>
                <p class="text-gray-400">{{ coin?.symbol }} • Rank #{{ coin?.rank }}</p>
              </div>
            </div>
            <button @click="close" class="p-2 hover:bg-dark-card rounded-lg transition-colors">
              <X class="w-6 h-6 text-gray-400" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 space-y-6">
            <!-- Price Section -->
            <div>
              <p class="text-sm text-gray-400 mb-2">Current Price</p>
              <div class="flex items-end gap-4">
                <p class="text-4xl font-bold text-white">{{ formatPrice(coin?.price) }}</p>
                <p class="text-xl font-medium mb-1" :class="coin?.change24h >= 0 ? 'text-emerald-500' : 'text-red-500'">
                  {{ coin?.change24h >= 0 ? '+' : '' }}{{ coin?.change24h?.toFixed(2) }}%
                </p>
              </div>
            </div>

            <!-- Stats Grid -->
            <div class="grid grid-cols-2 gap-4">
              <div class="glass-card p-4">
                <p class="text-sm text-gray-400 mb-1">Market Cap</p>
                <p class="text-lg font-semibold text-white">{{ formatCurrency(coin?.marketCap) }}</p>
              </div>
              <div class="glass-card p-4">
                <p class="text-sm text-gray-400 mb-1">24h Volume</p>
                <p class="text-lg font-semibold text-white">{{ formatCurrency(coin?.volume24h) }}</p>
              </div>
              <div class="glass-card p-4">
                <p class="text-sm text-gray-400 mb-1">Circulating Supply</p>
                <p class="text-lg font-semibold text-white">{{ formatSupply(coin?.supply) }}</p>
              </div>
              <div class="glass-card p-4">
                <p class="text-sm text-gray-400 mb-1">Max Supply</p>
                <p class="text-lg font-semibold text-white">
                  {{ coin?.maxSupply ? formatSupply(coin.maxSupply) : '∞' }}
                </p>
              </div>
            </div>

            <!-- Price Changes -->
            <div class="glass-card p-4">
              <p class="text-sm text-gray-400 mb-3">Price Changes</p>
              <div class="grid grid-cols-3 gap-4">
                <div>
                  <p class="text-xs text-gray-500 mb-1">1 Hour</p>
                  <p class="font-medium" :class="coin?.change1h >= 0 ? 'text-emerald-500' : 'text-red-500'">
                    {{ coin?.change1h >= 0 ? '+' : '' }}{{ coin?.change1h?.toFixed(2) }}%
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-500 mb-1">24 Hours</p>
                  <p class="font-medium" :class="coin?.change24h >= 0 ? 'text-emerald-500' : 'text-red-500'">
                    {{ coin?.change24h >= 0 ? '+' : '' }}{{ coin?.change24h?.toFixed(2) }}%
                  </p>
                </div>
                <div>
                  <p class="text-xs text-gray-500 mb-1">7 Days</p>
                  <p class="font-medium" :class="coin?.change7d >= 0 ? 'text-emerald-500' : 'text-red-500'">
                    {{ coin?.change7d >= 0 ? '+' : '' }}{{ coin?.change7d?.toFixed(2) }}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { X } from 'lucide-vue-next'

const props = defineProps({
  isOpen: Boolean,
  coin: Object
})

const emit = defineEmits(['close'])

const close = () => {
  emit('close')
}

const formatPrice = (price) => {
  if (!price) return '$0.00'
  if (price >= 1) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  } else if (price >= 0.01) {
    return `$${price.toFixed(4)}`
  } else {
    return `$${price.toFixed(6)}`
  }
}

const formatCurrency = (value) => {
  if (!value) return '$0'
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
  if (!supply) return '0'
  if (supply >= 1e9) {
    return `${(supply / 1e9).toFixed(2)}B`
  } else if (supply >= 1e6) {
    return `${(supply / 1e6).toFixed(2)}M`
  }
  return supply.toLocaleString()
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.3s ease;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.95);
}
</style>
