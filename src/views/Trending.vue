<template>
  <AppLayout>
    <div class="space-y-6">
      <!-- Page Header -->
      <div>
        <h1 class="text-3xl font-bold text-white mb-2">Trending</h1>
        <p class="text-gray-400">Top performing cryptocurrencies</p>
      </div>
      <GainersLosers @select-coin="openCoinModal" />
      <div class="space-y-4">
        <h2 class="text-xl font-bold text-white">Top Movers</h2>
        <CryptoTable @select-coin="openCoinModal" />
      </div>
    </div>

    <!-- Coin Detail Modal -->
    <CoinDetailModal
      :is-open="isModalOpen"
      :coin="selectedCoin"
      @close="closeModal"
    />
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCryptoStore } from '../stores/crypto'
import AppLayout from '../components/layout/AppLayout.vue'
import GainersLosers from '../components/dashboard/GainersLosers.vue'
import CryptoTable from '../components/dashboard/CryptoTable.vue'
import CoinDetailModal from '../components/dashboard/CoinDetailModal.vue'

const cryptoStore = useCryptoStore()

const isModalOpen = ref(false)
const selectedCoin = ref(null)

const openCoinModal = (coin) => {
  selectedCoin.value = coin
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  selectedCoin.value = null
}

onMounted(() => {
  cryptoStore.fetchCryptos()
})
</script>
