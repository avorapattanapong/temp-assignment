<script setup>
import { RouterView } from 'vue-router'
import { useRouter, useRoute } from 'vue-router'
import { watch } from 'vue'
import Header from './components/Header.vue'
import { useAppStore } from './stores/appStore'

const appStore = useAppStore()
const router = useRouter()
const route = useRoute()

watch(
  () => appStore.isAdminMode,
  (isAdmin) => {
    if (!isAdmin && route.name === 'product-edit') {
      router.replace({
        name: 'home',
        query: {
          ...route.query,
        },
      })
    }
  },
)
</script>

<template>
  <Header />
  <RouterView />
</template>
