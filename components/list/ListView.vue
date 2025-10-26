<script setup>
import { useI18n } from 'vue-i18n'
import DataView from 'primevue/dataview'
import Button from 'primevue/button'
import Image from 'primevue/image'
import Tag from 'primevue/tag'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../../stores/productStore'
import { useAppStore } from '../../stores/appStore'
import { useRoute, useRouter } from 'vue-router'

const productStore = useProductStore()
const appStore = useAppStore()
const { filteredProducts, priceByProductId } = storeToRefs(productStore)
const { isAdminMode } = storeToRefs(appStore)
const router = useRouter()
const route = useRoute()

const { t } = useI18n()

const priceFormatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
})

const formatPrice = (price) => priceFormatter.format(price)

const ratingCache = new Map()
const getRating = (product) => {
  if (!ratingCache.has(product.id)) {
    const generated = Math.round((Math.random() * 2 + 3) * 10) / 10
    ratingCache.set(product.id, generated)
  }
  return ratingCache.get(product.id)
}

const openEditor = (product) => {
  if (!product || !product.id) return

  router.push({
    name: 'product-view',
    params: {
      productId: product.id,
    },
    query: {
      ...route.query,
    },
  })
}

function editProduct(productId) {
  router.push({ path: `/${productId}` })
}
</script>

<template>
  <DataView :value="filteredProducts">
    <template #list="slotProps">
      <div class="flex flex-column">
        <div v-for="(item, index) in slotProps.items" :key="index">
          <div
            class="flex flex-column sm:flex-row sm:align-items-center p-6 gap-4"
            :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }"
          >
            <div class="md:w-40 relative">
              <Image
                class="block xl:block mx-auto rounded w-full"
                :src="item.logoLocation"
                :alt="item.name"
                width="250"
                preview
              />
              <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                <Tag :value="t('products.inventoryStatus.INSTOCK')" severity="success"></Tag>
              </div>
            </div>
            <div
              class="flex flex-column md:flex-row justify-content-between md:align-items-center flex-1 gap-6"
            >
              <div
                class="flex flex-row md:flex-column justify-content-between align-items-start gap-2"
              >
                <div>
                  <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                  <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">
                    {{ item.productTagline }}
                  </span>
                </div>
                <div class="bg-surface-100 p-1" style="border-radius: 30px">
                  <div
                    class="bg-surface-0 flex align-items-center gap-2 justify-content-center py-1 px-2"
                    style="
                      border-radius: 30px;
                      box-shadow:
                        0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                        0px 1px 2px 0px rgba(0, 0, 0, 0.06);
                    "
                  >
                    <span class="text-surface-900 font-medium text-sm">{{ getRating(item) }}</span>
                    <i class="pi pi-star-fill text-yellow-500"></i>
                  </div>
                </div>
              </div>
              <div class="flex flex-column md:align-items-end gap-8">
                <!-- TODO: Make currency configurable -->
                <span class="text-xl font-semibold">
                  {{ formatPrice(priceByProductId[item.id]) }}
                </span>
                <div class="flex flex-row-reverse md:flex-row gap-2">
                  <template v-if="!isAdminMode">
                    <Button icon="pi pi-heart" variant="outlined"></Button>
                    <Button
                      icon="pi pi-shopping-cart"
                      :label="t('products.actions.buyNow')"
                      class="flex-auto md:flex-initial whitespace-nowrap"
                    />
                    <Button :label="t('products.actions.addToCart')" variant="link" />
                  </template>
                  <Button
                    v-else
                    :label="t('products.actions.view')"
                    variant="outlined"
                    class="flex-auto md:flex-initial whitespace-nowrap"
                    @click="editProduct(item.id)"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </DataView>
</template>
