<template>
  <nav class="fixed bottom-0 left-0 right-0 h-16 bg-dark-secondary border-t border-dark z-40">
    <div class="h-full flex items-center justify-around">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="flex flex-col items-center justify-center gap-1 px-4 py-2 transition-colors"
        :class="isActive(item.path) ? 'text-emerald-500' : 'text-gray-400'"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span class="text-xs font-medium">{{ item.label }}</span>
      </router-link>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { LayoutDashboard, TrendingUp, Flame } from 'lucide-vue-next'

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
