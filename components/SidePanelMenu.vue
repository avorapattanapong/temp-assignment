<script setup>
import { ref } from 'vue'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Divider from 'primevue/divider'
import Badge from 'primevue/badge'

const activeSection = ref('dashboard')

const primaryNav = [
  { key: 'dashboard', label: 'Dashboard', icon: 'pi pi-th-large' },
  { key: 'analytics', label: 'Analytics', icon: 'pi pi-chart-line' },
  { key: 'campaigns', label: 'Campaigns', icon: 'pi pi-bolt', badge: 'New' },
  { key: 'messages', label: 'Messages', icon: 'pi pi-inbox', counter: 5 },
]

const secondaryNav = [
  { key: 'tasks', label: 'Tasks', icon: 'pi pi-check-circle' },
  { key: 'calendar', label: 'Calendar', icon: 'pi pi-calendar' },
  { key: 'files', label: 'Files', icon: 'pi pi-folder' },
]

const quickLinks = [
  { key: 'support', label: 'Support', icon: 'pi pi-life-ring' },
  { key: 'settings', label: 'Settings', icon: 'pi pi-cog' },
]

const setActive = (key) => {
  activeSection.value = key
}
</script>

<template>
  <aside class="surface-card border-round-xl shadow-2 p-4 flex flex-column gap-4 w-full md:w-20rem">
    <div class="flex align-items-center gap-3">
      <Avatar
        image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png"
        size="large"
        shape="circle"
        alt="Workspace Owner"
      />
      <div class="flex flex-column">
        <span class="text-sm text-surface-500 uppercase">Workspace</span>
        <span class="font-medium text-lg">Apollo Marketing</span>
      </div>
      <Button icon="pi pi-plus" rounded text severity="secondary" aria-label="Add" />
    </div>

    <div class="surface-50 border-round-lg p-3 flex align-items-center justify-content-between">
      <div class="flex flex-column">
        <span class="text-sm text-surface-500">Team Plan</span>
        <span class="font-semibold">42/50 seats</span>
      </div>
      <Button label="Upgrade" size="small" severity="secondary" outlined />
    </div>

    <Divider />

    <nav class="flex flex-column gap-1">
      <label class="text-xs text-surface-500 font-semibold uppercase mb-2">
        Main
      </label>
      <template v-for="item in primaryNav" :key="item.key">
        <button
          class="flex align-items-center gap-2 p-3 border-round-lg w-full text-left transition-duration-200 cursor-pointer"
          :class="[
            activeSection === item.key
              ? 'surface-200 text-primary font-semibold'
              : 'surface-0 text-surface-600',
          ]"
          type="button"
          @click="setActive(item.key)"
        >
          <i :class="[item.icon, 'text-sm']" />
          <span class="flex-1">{{ item.label }}</span>
          <Badge
            v-if="item.badge"
            :value="item.badge"
            severity="info"
            class="uppercase text-xs font-semibold"
          />
          <Badge
            v-else-if="item.counter"
            :value="item.counter"
            severity="danger"
            size="small"
          />
        </button>
      </template>
    </nav>

    <Divider />

    <nav class="flex flex-column gap-1">
      <label class="text-xs text-surface-500 font-semibold uppercase mb-2">
        Productivity
      </label>
      <template v-for="item in secondaryNav" :key="item.key">
        <button
          class="flex align-items-center gap-2 p-3 border-round-lg w-full text-left transition-duration-200 cursor-pointer"
          :class="[
            activeSection === item.key
              ? 'surface-200 text-primary font-semibold'
              : 'surface-0 text-surface-600',
          ]"
          type="button"
          @click="setActive(item.key)"
        >
          <i :class="[item.icon, 'text-sm']" />
          <span class="flex-1">{{ item.label }}</span>
        </button>
      </template>
    </nav>

    <Divider />

    <nav class="flex flex-column gap-1">
      <label class="text-xs text-surface-500 font-semibold uppercase mb-2">
        Shortcuts
      </label>
      <template v-for="item in quickLinks" :key="item.key">
        <button
          class="flex align-items-center gap-2 p-3 border-round-lg w-full text-left text-surface-600 transition-duration-200 surface-0 cursor-pointer"
          type="button"
        >
          <i :class="[item.icon, 'text-sm']" />
          <span class="flex-1">{{ item.label }}</span>
        </button>
      </template>
    </nav>
  </aside>
</template>
