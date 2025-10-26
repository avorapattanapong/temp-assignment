import { defineStore } from 'pinia'
import { ref } from 'vue'
import { SEARCH_FIELD_TYPES } from '../contants/app'

export const useAppStore = defineStore('app', () => {
  const storeName = ref('Default Store')
  const searchField = ref(SEARCH_FIELD_TYPES.NAME)
  const searchText = ref('')
  const isAdminMode = ref(false)

  const setStoreName = (name) => {
    storeName.value = name
  }

  const toggleAdminMode = () => {
    isAdminMode.value = !isAdminMode.value
  }

  return {
    storeName,
    searchField,
    searchText,
    isAdminMode,
    setStoreName,
    toggleAdminMode,
  }
})
