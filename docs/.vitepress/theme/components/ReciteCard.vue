<!-- docs/.vitepress/theme/components/ReciteCard.vue -->
<script setup>
import { ref, onMounted } from 'vue'

const showAnswer = ref(false)
const globalDisabled = ref(false)

onMounted(() => {
  // 检查 localStorage 中是否有全局设置
  const saved = localStorage.getItem('recite-disabled')
  if (saved !== null) {
    globalDisabled.value = saved === 'true'
  }
  
  // 监听全局自定义事件，以便在导航栏或其他地方切换
  window.addEventListener('toggle-recite', (e) => {
    globalDisabled.value = e.detail
  })
})

const toggleLocal = () => {
  if (globalDisabled.value) return
  showAnswer.value = !showAnswer.value
}
</script>

<template>
  <div 
    class="recite-card" 
    :class="{ 'disabled': globalDisabled }"
    @click="toggleLocal"
  >
    <div class="content" :class="{ 'blurred': !showAnswer && !globalDisabled }">
      <slot></slot>
    </div>
    <span class="tip" v-if="!showAnswer && !globalDisabled">👆 点击查看重点</span>
    <span class="tip-disabled" v-if="globalDisabled">✅ 已显示所有重点 (全局开关已开启)</span>
  </div>
</template>

<style scoped>
.recite-card {
  background: var(--vp-c-bg-soft);
  padding: 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  margin: 1.5rem 0;
  border-left: 5px solid var(--vp-c-brand-1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
.recite-card.disabled {
  cursor: default;
  border-left-color: var(--vp-c-green-1);
}
.recite-card:hover:not(.disabled) {
  background: var(--vp-c-bg-mute);
}
.content.blurred {
  filter: blur(8px);
  user-select: none;
  opacity: 0.4;
}
/* 确保内容在模糊时不会溢出 */
.content {
  transition: filter 0.3s ease, opacity 0.3s ease;
}
.tip, .tip-disabled {
  font-size: 11px;
  color: var(--vp-c-text-3);
  display: block;
  margin-top: 8px;
  text-align: center;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.tip-disabled {
  color: var(--vp-c-green-1);
}
</style>
