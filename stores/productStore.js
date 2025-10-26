import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchData, fetchPricesData } from './apiUtils'
import { SEARCH_FIELD_TYPES } from '../contants/app'

const normalise = (value) => {
  if (value === undefined || value === null) return ''
  return String(value).toLowerCase()
}

export const useProductStore = defineStore('product', () => {
  const isFetchingProducts = ref(false)
  const isFetchingPrices = ref(false)
  const products = ref([])
  const searchFieldText = ref('')
  const searchFieldType = ref(SEARCH_FIELD_TYPES.NAME)
  const priceByProductId = ref({})

  const fetchPrices = async () => {
    isFetchingPrices.value = true
    try {
      const payload = await fetchPricesData()
      priceByProductId.value = payload.prices
    } catch (error) {
      console.error('Failed to fetch prices', error)
    } finally {
      isFetchingPrices.value = false
    }
  }

  const fetchProducts = async () => {
    isFetchingProducts.value = true

    try {
      const payload = await fetchData()
      products.value = payload.products
    } catch (error) {
      console.error('Failed to fetch products', error)
    } finally {
      isFetchingProducts.value = false
    }
  }

  const filteredProducts = computed(() => {
    const query = normalise(searchFieldText.value)
    if (!query) return products.value

    return products.value.filter((product) => {
      switch (searchFieldType.value) {
        case SEARCH_FIELD_TYPES.NAME:
          return normalise(product.name).includes(query)
        case SEARCH_FIELD_TYPES.ID:
          return normalise(product.id).includes(query)
        case SEARCH_FIELD_TYPES.TAG_LINE:
          return normalise(product.productTagline).includes(query)
        default:
          return true
      }
    })
  })

  const resetSearch = () => {
    searchFieldText.value = ''
    searchFieldType.value = SEARCH_FIELD_TYPES.NAME
  }

  const setSearchFieldType = (type) => {
    searchFieldType.value = type
  }

  const setSearchFieldText = (text) => {
    searchFieldText.value = text
  }

  const updateProduct = (productId, updates) => {
    const index = products.value.findIndex((product) => String(product.id) === String(productId))

    if (index === -1) return

    products.value[index] = {
      ...products.value[index],
      ...updates,
    }
  }

  return {
    fetchProducts,
    fetchPrices,
    priceByProductId,
    products,
    isFetchingProducts,
    isFetchingPrices,
    searchFieldType,
    searchFieldText,
    setSearchFieldType,
    setSearchFieldText,
    resetSearch,
    filteredProducts,
    updateProduct,
  }
})
