<!-- docs/.vitepress/theme/components/ReciteSwitcher.vue -->
<script setup>
import { ref, onMounted } from 'vue'

const isDisabled = ref(false)

onMounted(() => {
  const saved = localStorage.getItem('recite-disabled')
  isDisabled.value = saved === 'true'
})

const toggle = () => {
  isDisabled.value = !isDisabled.value
  localStorage.setItem('recite-disabled', isDisabled.value.toString())
  // 派发全局事件通知所有 ReciteCard 组件
  window.dispatchEvent(new CustomEvent('toggle-recite', { detail: isDisabled.value }))
}
</script>

<template>
  <div class="switcher-container" @click="toggle" :title="isDisabled ? '启用遮挡模式' : '显示所有重点'">
    <div class="icon" :class="{ 'active': !isDisabled }">
      <svg v-if="!isDisabled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
        <path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
        <path fill="currentColor" d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.82l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.74-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.73 10.03 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.34-1.2l1.86 1.86c.17.37.27.79.27 1.24l-2.13-2.13c.45 0 .87.1 1.24.27z"/>
      </svg>
    </div>
    <span class="label">{{ isDisabled ? '背诵: 关' : '背诵: 开' }}</span>
  </div>
</template>

<style scoped>
.switcher-container {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  background: var(--vp-c-bg-mute);
  cursor: pointer;
  user-select: none;
  transition: all 0.2s;
  border: 1px solid var(--vp-c-divider);
}
.switcher-container:hover {
  background: var(--vp-c-bg-soft);
  border-color: var(--vp-c-brand-1);
}
.icon {
  display: flex;
  align-items: center;
  color: var(--vp-c-text-2);
}
.icon.active {
  color: var(--vp-c-brand-1);
}
.label {
  font-size: 13px;
  font-weight: 500;
}
</style>
