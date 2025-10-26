<script setup>
import { computed, reactive, watch } from 'vue'
import Drawer from 'primevue/drawer'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Button from 'primevue/button'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../../stores/productStore.js'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const { products } = storeToRefs(productStore)
const updateProduct = productStore.updateProduct

const selectedProductId = computed(() => route.params.id || null)

const isVisible = computed(() => {
  const id = route.params.id
  const path = route.path
  return Boolean(id) && path !== '/'
})

const selectedProduct = computed(() => {
  if (!products.value || !selectedProductId.value) return null
  const foundProduct = products.value.find(
    (product) => String(product.id) === String(selectedProductId.value),
  )
  return foundProduct || null
})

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

const closeDrawer = () => {
  router.push({ path: '/' })
}

const saveChanges = () => {
  if (!selectedProduct.value) return
  updateProduct(selectedProduct.value.id, {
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
</script>

<template>
  <Drawer
    v-model:visible="isVisible"
    position="right"
    modal
    :block-scroll="false"
    :header="selectedProduct ? t('products.editor.title', { name: selectedProduct.name }) : t('products.editor.emptyStateTitle')"
    class="w-full sm:w-25rem lg:w-30rem"
  >
    <template v-if="selectedProduct">
      <div class="flex flex-column gap-4">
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
              @click="closeDrawer"
          />
          <Button
              type="button"
              icon="pi pi-save"
              :label="t('products.editor.save')"
              @click="saveChanges"
          />
        </div>
      </div>
    </template>
    <template v-else>
      <p class="text-sm text-surface-500">
        {{ t('products.editor.emptyStateDescription') }}
      </p>
    </template>
  </Drawer>
</template>
