`<template>
  <div class="min-h-screen bg-dark">
    <!-- Desktop Sidebar -->
    <Sidebar class="hidden lg:block" />
    
    <!-- Main Content Area -->
    <div class="lg:ml-64">
      <!-- Header -->
      <Header />
      
      <!-- Page Content -->
      <main class="p-6 pt-20">
        <slot />
      </main>
    </div>
    
    <!-- Mobile Bottom Navigation -->
    <MobileNav class="lg:hidden" />
  </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'
import MobileNav from './MobileNav.vue'
</script>
