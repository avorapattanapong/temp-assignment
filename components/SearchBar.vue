<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import Inplace from 'primevue/inplace'
import Button from 'primevue/button'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import { SEARCH_FIELD_TYPES } from '../contants/app'
import { useProductStore } from '../stores/productStore'

const { t } = useI18n()
const productStore = useProductStore()
const { searchFieldType, searchFieldText } = storeToRefs(productStore)

const selectSearchField = computed(() => [
  { label: t('app.search.byName'), value: SEARCH_FIELD_TYPES.NAME },
  { label: t('app.search.byId'), value: SEARCH_FIELD_TYPES.ID },
  { label: t('app.search.byTagLine'), value: SEARCH_FIELD_TYPES.TAG_LINE },
])

const selectedFieldType = computed({
  get: () => searchFieldType.value,
  set: (value) => productStore.setSearchFieldType(value),
})

const searchText = computed({
  get: () => searchFieldText.value,
  set: (value) => productStore.setSearchFieldText(value),
})

const handleClose = (closeCallback) => {
  productStore.resetSearch()
  closeCallback()
}
</script>

<template>
  <Inplace>
    <template #display><i class="pi pi-search" /></template>
    <template #content="{ closeCallback }">
      <span class="inline-flex align-items-center gap-2">
        <IconField>
          <InputIcon>
            <i class="pi pi-search" />
          </InputIcon>
          <InputText v-model="searchText" :placeholder="t('app.search.placeholder')" />
        </IconField>
        <Select
          v-model="selectedFieldType"
          :options="selectSearchField"
          option-label="label"
          option-value="value"
          :placeholder="t('app.search.selectFieldPlaceholder')"
          class="w-full md:w-56"
        />
        <Button icon="pi pi-times" text severity="danger" @click="handleClose(closeCallback)" />
      </span>
    </template>
  </Inplace>
</template>
