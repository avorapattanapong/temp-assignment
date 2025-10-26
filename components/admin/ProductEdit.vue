<script setup>
import { computed, reactive, watch } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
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
const { products, isFetchingProducts } = storeToRefs(productStore)
const { isAdminMode } = storeToRefs(appStore)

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

const closeDrawer = () => {
  router.replace({
    name: 'home',
    query: {
      ...route.query,
    },
  })
}

const goToView = () => {
  if (!productId.value) return

  router.push({
    name: 'product-view',
    params: {
      productId: productId.value,
    },
    query: {
      ...route.query,
    },
  })
}

const saveChanges = () => {
  if (!selectedProduct.value) return

  productStore.updateProduct(selectedProduct.value.id, {
    name: formState.name,
    productTagline: formState.productTagline,
    shortDescription: formState.shortDescription,
    longDescription: formState.longDescription,
    logoLocation: formState.logoLocation,
    productUrl: formState.productUrl,
    orderUrl: formState.orderUrl,
  })

  closeDrawer()
}

const formState = reactive({
  name: '',
  productTagline: '',
  shortDescription: '',
  longDescription: '',
  logoLocation: '',
  productUrl: '',
  orderUrl: '',
})

const resetForm = () => {
  formState.name = ''
  formState.productTagline = ''
  formState.shortDescription = ''
  formState.longDescription = ''
  formState.logoLocation = ''
  formState.productUrl = ''
  formState.orderUrl = ''
}

watch(
  selectedProduct,
  (product) => {
    if (!product) {
      resetForm()
      return
    }

    formState.name = product.name || ''
    formState.productTagline = product.productTagline || ''
    formState.shortDescription = product.shortDescription || ''
    formState.longDescription = product.longDescription || ''
    formState.logoLocation = product.logoLocation || ''
    formState.productUrl = product.productUrl || ''
    formState.orderUrl = product.orderUrl || ''
  },
  { immediate: true },
)

watch(
  isAdminMode,
  (isAdmin) => {
    if (!isAdmin) {
      closeDrawer()
    }
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="selectedProduct" class="flex flex-column gap-4">
    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-name">
        {{ t('products.editor.fields.name') }}
      </label>
      <InputText id="product-name" v-model="formState.name" autofocus />
    </div>

    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-tagline">
        {{ t('products.editor.fields.tagline') }}
      </label>
      <InputText id="product-tagline" v-model="formState.productTagline" />
    </div>

    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-short-description">
        {{ t('products.editor.fields.shortDescription') }}
      </label>
      <Textarea
        id="product-short-description"
        v-model="formState.shortDescription"
        auto-resize
        rows="4"
      />
    </div>

    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-long-description">
        {{ t('products.editor.fields.longDescription') }}
      </label>
      <Textarea
        id="product-long-description"
        v-model="formState.longDescription"
        auto-resize
        rows="6"
      />
    </div>

    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-logo">
        {{ t('products.editor.fields.logoLocation') }}
      </label>
      <InputText id="product-logo" v-model="formState.logoLocation" />
    </div>

    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-url">
        {{ t('products.editor.fields.productUrl') }}
      </label>
      <InputText id="product-url" v-model="formState.productUrl" />
    </div>

    <div class="flex flex-column gap-2">
      <label class="text-sm font-medium" for="product-order-url">
        {{ t('products.editor.fields.orderUrl') }}
      </label>
      <InputText id="product-order-url" v-model="formState.orderUrl" />
    </div>

    <div class="flex justify-content-end gap-2 pt-2">
      <Button
        type="button"
        variant="outlined"
        severity="secondary"
        :label="t('products.editor.cancel')"
        @click="goToView"
      />
      <Button
        type="button"
        icon="pi pi-save"
        :disabled="!isAdminMode || isFetchingProducts"
        :label="t('products.editor.save')"
        @click="saveChanges"
      />
    </div>
  </div>
  <p v-else class="text-sm text-surface-500">
    {{ t('products.editor.emptyStateDescription') }}
  </p>
</template>
