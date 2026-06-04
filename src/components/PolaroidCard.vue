<template>
  <div class="polaroid relative mx-auto animate-fade-in" ref="polaroidRef">
    <!-- User Photo -->
    <div class="w-full aspect-square overflow-hidden flex items-center justify-center relative bg-[#E2DDD6]">
      <img v-if="photoData" :src="photoData" alt="Foto Pengguna" class="w-full h-full object-cover" crossorigin="anonymous" />
      <div v-else class="text-[#A8A29E] font-['DM_Mono'] text-xs uppercase tracking-widest">Preview Foto</div>
    </div>

    <!-- Caption Area -->
    <div class="mt-4 text-center relative z-20">
      <p class="font-['Cormorant_Garamond'] italic font-medium text-[13px] leading-tight text-[#57534E]">
        Wedding of<br>
        <span class="text-base font-semibold not-italic tracking-wide block mt-1">Wildan & Deva</span>
      </p>
      
      <div class="h-px w-8 bg-[#E2DDD6] mx-auto my-2"></div>
      
      <p class="font-['Josefin_Sans'] text-[8px] uppercase tracking-[0.2em] text-[#7C3D20] font-semibold mt-1">
        ✦ Photo Booth ✦
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  photoData: String
})

const polaroidRef = ref(null)

defineExpose({ polaroidRef })
</script>
