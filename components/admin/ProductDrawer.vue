<script setup>
import { computed } from 'vue'
import Drawer from 'primevue/drawer'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../../stores/productStore'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const productStore = useProductStore()
const { products, isFetchingProducts } = storeToRefs(productStore)

const productId = computed(() => {
  const { productId } = route.params
  return productId !== undefined ? productId : null
})

const selectedProduct = computed(() => {
  if (!productId.value) return null

  return (
    products.value.find((product) => String(product.id) === String(productId.value)) || null
  )
})

const isVisible = computed({
  get() {
    return Boolean(productId.value)
  },
  set(value) {
    if (!value && productId.value) {
      router.replace({
        name: 'home',
        query: {
          ...route.query,
        },
      })
    }
  },
})

const isEditRoute = computed(() => route.name === 'product-edit')

const drawerHeader = computed(() => {
  if (!selectedProduct.value) {
    return t('products.editor.emptyStateTitle')
  }

  if (isEditRoute.value) {
    return t('products.editor.title', { name: selectedProduct.value.name })
  }

  return selectedProduct.value.name
})

const isLoadingProduct = computed(() => {
  return Boolean(productId.value) && !selectedProduct.value && isFetchingProducts.value
})
</script>

<template>
  <Drawer
    v-model:visible="isVisible"
    position="right"
    modal
    :block-scroll="false"
    :header="drawerHeader"
    class="w-full sm:w-25rem lg:w-30rem"
  >
    <template v-if="isLoadingProduct">
      <p class="text-sm text-surface-500">
        {{ t('app.productsLoading') }}
      </p>
    </template>
    <template v-else-if="selectedProduct">
      <RouterView />
    </template>
    <template v-else>
      <p class="text-sm text-surface-500">
        {{ t('products.editor.emptyStateDescription') }}
      </p>
    </template>
  </Drawer>
</template>
