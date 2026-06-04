<template>
  <div v-if="show" class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1C1917] text-[#FDFAF5] px-6 py-3 shadow-lg flex items-center gap-3 z-50 transition-all">
    <svg v-if="status === 'success'" class="w-5 h-5 text-[#E2DDD6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
    </svg>
    <svg v-else-if="status === 'error'" class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
    <svg v-else class="w-5 h-5 text-[#E2DDD6] animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
    <span class="font-['DM_Mono'] text-xs uppercase tracking-wider">{{ message }}</span>
  </div>
</template>

<script setup>
defineProps({
  show: Boolean,
  status: {
    type: String, // 'loading', 'success', 'error'
    default: 'loading'
  },
  message: String
})
</script>
