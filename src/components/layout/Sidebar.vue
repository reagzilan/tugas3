<template>
  <aside class="fixed left-0 top-0 h-screen w-64 bg-dark-secondary border-r border-dark z-40">
    <div class="flex flex-col h-full">
      <!-- Logo -->
      <div class="p-6 border-b border-dark">
        <router-link to="/" class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <TrendingUp class="w-6 h-6 text-white" />
          </div>
          <span class="text-xl font-bold text-white">CryptoVault</span>
        </router-link>
      </div>
      
      <!-- Navigation Links -->
      <nav class="flex-1 p-4 space-y-2">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
          :class="isActive(item.path) 
            ? 'bg-emerald-500/10 text-emerald-500' 
            : 'text-gray-400 hover:bg-dark-card hover:text-white'"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span class="font-medium">{{ item.label }}</span>
        </router-link>
      </nav>
      
      <!-- Footer Info -->
      <div class="p-4 border-t border-dark">
        <div class="text-xs text-gray-500 text-center">
          <p>© 2026 CryptoVault</p>
          <p class="mt-1">Real-time crypto data</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { LayoutDashboard, TrendingUp, Flame, Star } from 'lucide-vue-next'

const route = useRoute()

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/markets', label: 'Markets', icon: TrendingUp },
  { path: '/trending', label: 'Trending', icon: Flame },
]

const isActive = (path) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>
