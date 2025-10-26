<script setup>
import { useAppStore } from '../../stores/appStore'
import SearchBar from '../../components/SearchBar.vue'

const appStore = useAppStore()
</script>

<template>
  <div class="flex flex-column md:flex-row md:align-items-center md:justify-content-between gap-4">
    <h1 class="text-2xl font-semibold m-0">{{ appStore.storeName }}</h1>
    <SearchBar />
  </div>
</template>
