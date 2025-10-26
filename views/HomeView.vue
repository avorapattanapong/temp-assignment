<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import Skeleton from 'primevue/skeleton'
import ListView from '../components/list/ListView.vue'
import ListViewHeader from '../components/list/ListViewHeader.vue'
import { useProductStore } from '../stores/productStore'
import ProductEditDrawer from '../components/edit/ProductEditDrawer.vue'

const productStore = useProductStore()

onMounted(() => {
  productStore.resetSearch()
  productStore.fetchPrices()
  productStore.fetchProducts()
})
</script>

<template>
  <main class="p-6 space-y-4">
    <ListViewHeader />

    <div v-if="productStore.isFetchingProducts || productStore.isFetchingPrices">
      <Skeleton class="mb-2"></Skeleton>
      <Skeleton width="10rem" class="mb-2"></Skeleton>
      <Skeleton width="5rem" class="mb-2"></Skeleton>
      <Skeleton height="2rem" class="mb-2"></Skeleton>
      <Skeleton width="10rem" height="4rem"></Skeleton>

      <Skeleton class="mb-2"></Skeleton>
      <Skeleton width="10rem" class="mb-2"></Skeleton>
      <Skeleton width="5rem" class="mb-2"></Skeleton>
      <Skeleton height="2rem" class="mb-2"></Skeleton>
      <Skeleton width="10rem" height="4rem"></Skeleton>
    </div>
    <ListView v-else />
    <ProductEditDrawer />
  </main>
  <RouterView name="drawer" />
</template>
