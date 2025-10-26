<script setup>
import { ref } from 'vue'
import Avatar from 'primevue/avatar'
import Image from 'primevue/image'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import { useI18n } from 'vue-i18n'
import SidePanelMenu from './SidePanelMenu.vue'
import { useAppStore } from '../stores/appStore'

const { t } = useI18n()
const logo = '/logo.svg'
const appStore = useAppStore()
const isMenuVisible = ref(false)

function handleAdminToggle() {
  appStore.toggleAdminMode()
}
</script>

<template>
  <header class="mt-2">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div class="flex items-center gap-2">
        <Button
          icon="pi pi-bars"
          size="large"
          rounded
          text
          aria-label="Open navigation menu"
          @click="isMenuVisible = true"
        />
        <Image :src="logo" :alt="t('header.logoAlt')" width="120" />
      </div>

      <div class="flex flex-row sm:ml-auto items-center gap-2">
        <Button
          size="small"
          class="px-2 my-2 whitespace-nowrap"
          :icon="appStore.isAdminMode ? 'pi pi-lock-open' : 'pi pi-lock'"
          :label="appStore.isAdminMode ? t('app.admin.exitAdminMode') : t('app.admin.enterAdminMode')"
          @click="handleAdminToggle"
        />
        <Avatar
          class="mr-2 mt-2"
          shape="circle"
          :label="t('header.userAvatarInitial')"
          :aria-label="t('header.userAvatarInitial')"
        />
      </div>
    </div>
    <Drawer v-model:visible="isMenuVisible" position="left" modal class="max-w-full sm:w-20rem">
      <SidePanelMenu />
    </Drawer>
  </header>
</template>
