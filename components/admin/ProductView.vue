<script setup>
import { computed } from 'vue'
import Button from 'primevue/button'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../../stores/productStore'
import { useAppStore } from '../../stores/appStore'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const productStore = useProductStore()
const appStore = useAppStore()
const { products, priceByProductId } = storeToRefs(productStore)
const { isAdminMode } = storeToRefs(appStore)

const productId = computed(() => {
  const { productId } = route.params
  return productId !== undefined ? productId : null
})

const product = computed(() => {
  if (!productId.value) return null

  return products.value.find((item) => String(item.id) === String(productId.value)) || null
})

const productPrice = computed(() => {
  if (!product.value) return null
  return priceByProductId.value[product.value.id] ?? null
})

const priceFormatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
})

const formatPrice = (value) => {
  if (value === null || value === undefined) return ''
  return priceFormatter.format(value)
}

const closeDrawer = () => {
  router.replace({
    name: 'home',
    query: {
      ...route.query,
    },
  })
}

const goToEdit = () => {
  if (!productId.value) return

  router.push({
    name: 'product-edit',
    params: {
      productId: productId.value,
    },
    query: {
      ...route.query,
    },
  })
}
</script>

<template>
  <div v-if="product" class="flex flex-column gap-4">
    <div class="flex flex-column gap-1">
      <div class="flex flex-row justify-content-between align-items-center gap-1">
      <h2 class="text-xl font-semibold">{{ product.name }}</h2>
      <Button 
        size="small" 
        icon="pi pi-pencil"
        rounded
        @click="goToEdit" 
        />
      </div>
      <p class="text-sm text-surface-500">
        {{ product.productTagline }}
      </p>
    </div>

    <p class="text-sm">
      {{ product.shortDescription }}
    </p>

    <p class="text-sm text-surface-600 whitespace-pre-line">
      {{ product.longDescription }}
    </p>

    <div class="flex flex-column gap-2">
      <span class="text-sm font-medium text-surface-500">{{ t('products.editor.fields.logoLocation') }}</span>
      <a
        v-if="product.logoLocation"
        :href="product.logoLocation"
        target="_blank"
        rel="noopener noreferrer"
        class="text-primary underline text-sm"
      >
        {{ product.logoLocation }}
      </a>
      <span v-else class="text-sm text-surface-500">—</span>
    </div>

    <div class="flex flex-column gap-2">
      <span class="text-sm font-medium text-surface-500">{{ t('products.editor.fields.productUrl') }}</span>
      <a
        v-if="product.productUrl"
        :href="product.productUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="text-primary underline text-sm"
      >
        {{ product.productUrl }}
      </a>
      <span v-else class="text-sm text-surface-500">—</span>
    </div>

    <div class="flex flex-column gap-2">
      <span class="text-sm font-medium text-surface-500">{{ t('products.editor.fields.orderUrl') }}</span>
      <a
        v-if="product.orderUrl"
        :href="product.orderUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="text-primary underline text-sm"
      >
        {{ product.orderUrl }}
      </a>
      <span v-else class="text-sm text-surface-500">—</span>
    </div>

    <div class="flex justify-content-between align-items-center pt-2">
      <span v-if="productPrice !== null" class="text-lg font-semibold">
        {{ formatPrice(productPrice) }}
      </span>
      <div class="flex gap-2">
        <Button
          type="button"
          variant="outlined"
          severity="secondary"
          :label="t('products.editor.cancel')"
          @click="closeDrawer"
        />
        <Button
          v-if="isAdminMode"
          type="button"
          icon="pi pi-pencil"
          :label="t('products.actions.edit')"
          @click="goToEdit"
        />
      </div>
    </div>
  </div>
  <p v-else class="text-sm text-surface-500">
    {{ t('products.editor.emptyStateDescription') }}
  </p>
</template>
