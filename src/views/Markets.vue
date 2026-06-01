<template>
  <AppLayout>
    <div class="space-y-6">
      <!-- Page Header -->
      <div>
        <h1 class="text-3xl font-bold text-white mb-2">Markets</h1>
        <p class="text-gray-400">Explore all cryptocurrency markets</p>
      </div>

      <!-- Search & Filters -->
      <SearchFilter />

      <!-- Crypto Table -->
      <CryptoTable @select-coin="openCoinModal" />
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
import SearchFilter from '../components/dashboard/SearchFilter.vue'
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
