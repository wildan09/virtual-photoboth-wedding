<template>
  <div class="min-h-screen bg-[#F5F0E8] flex flex-col items-center justify-between py-10 px-4 relative overflow-x-hidden">
    <!-- Background Ornaments -->
    <svg viewBox="0 0 40 40" class="w-32 h-32 text-[#A8A29E] absolute -top-8 -left-8 opacity-20 pointer-events-none" fill="none" stroke="currentColor" stroke-width="0.5">
      <circle cx="20" cy="8" r="7"/> <circle cx="32" cy="20" r="7"/> <circle cx="20" cy="32" r="7"/> <circle cx="8" cy="20" r="7"/>
    </svg>
    <svg viewBox="0 0 40 40" class="w-32 h-32 text-[#A8A29E] absolute -bottom-8 -right-8 opacity-20 pointer-events-none" fill="none" stroke="currentColor" stroke-width="0.5">
      <circle cx="20" cy="8" r="7"/> <circle cx="32" cy="20" r="7"/> <circle cx="20" cy="32" r="7"/> <circle cx="8" cy="20" r="7"/>
    </svg>

    <!-- Header Section -->
    <div class="flex flex-col items-center text-center mt-2 z-10 w-full">
      <p class="font-['Josefin_Sans'] text-[10px] tracking-[0.3em] uppercase text-[#A8A29E] mb-2 animate-fade-in">
        Wedding of
      </p>
      <h1 class="font-['Cormorant_Garamond'] text-5xl italic font-light text-[#1C1917] leading-tight mb-2">
        Wildan & Deva
      </h1>
      
      <div class="w-full max-w-xs my-2">
        <OrnamentDivider />
      </div>
      
      <div class="font-['DM_Mono'] text-[#A8A29E] text-[9px] uppercase tracking-widest space-y-1">
        <p>{{ date }}</p>
        <p>{{ location }}</p>
      </div>
    </div>
    
    <!-- Couple Polaroid Image -->
    <div class="z-10 my-4 bg-[#FDFAF5] p-3 pb-8 shadow-md border border-[#E2DDD6]/80 w-full max-w-[150px] transform -rotate-[2deg] hover:rotate-0 hover:scale-105 transition-all duration-300 animate-fade-in">
      <div class="w-full aspect-square overflow-hidden bg-[#E2DDD6]">
        <img src="../assets/foto.jpeg" alt="Wildan & Deva" class="w-full h-full object-cover filter sepia-[6%] contrast-[1.03]" />
      </div>
      <div class="mt-3 text-center">
        <p class="font-['Cormorant_Garamond'] italic text-[11px] font-semibold text-[#57534E] leading-none">Wildan & Deva</p>
      </div>
    </div>
    
    <!-- Action Section -->
    <div class="my-6 z-10 flex flex-col items-center w-full">
      <button 
        @click="$router.push('/booth')" 
        class="bg-[#7C3D20] text-white font-['Josefin_Sans'] text-xs tracking-[0.25em] uppercase px-10 py-4 hover:bg-[#5C2D14] transition-all duration-300 transform hover:scale-[0.98] shadow-md flex items-center justify-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
        </svg>
        Mulai Ambil Foto
      </button>
    </div>

    <!-- Gallery Section -->
    <div class="w-full max-w-lg z-10 mt-2 flex flex-col items-center">
      <div class="flex items-center gap-2 mb-3">
        <span class="h-px w-6 bg-[#E2DDD6]"></span>
        <h2 class="font-['Josefin_Sans'] text-[10px] tracking-[0.2em] uppercase text-[#57534E] font-semibold">
          Galeri Polaroid Terbaru
        </h2>
        <span class="h-px w-6 bg-[#E2DDD6]"></span>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="w-full flex justify-center gap-4 py-4 overflow-hidden">
        <div 
          v-for="i in 3" 
          :key="i"
          class="flex-shrink-0 bg-[#FDFAF5] p-3 pb-8 shadow-sm border border-[#E2DDD6]/60 w-[120px] animate-pulse"
        >
          <div class="w-full aspect-square bg-[#E2DDD6]/50"></div>
          <div class="h-2 bg-[#E2DDD6]/50 mx-auto w-12 mt-4 rounded-sm"></div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="recentPhotos.length === 0" class="text-center py-6 px-4">
        <p class="font-['Lora'] italic text-xs text-[#A8A29E]">
          Belum ada foto yang diambil. <br>
          Jadilah yang pertama untuk mengabadikan kenangan! ✦
        </p>
      </div>

      <!-- Gallery List -->
      <div v-else class="w-full overflow-x-auto pb-4 pt-2 px-2 flex gap-4 scrollbar-hidden snap-x justify-start">
        <div 
          v-for="(photo, index) in recentPhotos" 
          :key="photo.id"
          class="flex-shrink-0 snap-center polaroid-thumb bg-[#FDFAF5] p-2.5 pb-6 shadow-md border border-[#E2DDD6]/80 w-[120px] transition-all duration-300 hover:scale-105 hover:rotate-0 hover:z-20 cursor-pointer"
          :style="getRotationStyle(index)"
          @click="openPreviewModal(photo.url)"
        >
          <div class="w-full aspect-square overflow-hidden bg-[#E2DDD6] relative">
            <img :src="photo.url" class="w-full h-full object-cover filter sepia-[6%] contrast-[1.03]" alt="Galeri Polaroid" loading="lazy" />
          </div>
          <div class="mt-2 text-center">
            <p class="font-['Cormorant_Garamond'] italic text-[9px] text-[#A8A29E] leading-none">Wildan & Deva</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox Preview Modal -->
    <div v-if="previewUrl" class="fixed inset-0 bg-[#1C1917]/80 backdrop-blur-xs z-50 flex items-center justify-center p-4" @click="previewUrl = null">
      <div class="relative bg-[#FDFAF5] p-4 pb-12 shadow-2xl max-w-sm w-full border border-[#E2DDD6] transform transition-transform duration-300 animate-fade-in" @click.stop>
        <button @click="previewUrl = null" class="absolute top-4 right-4 text-[#A8A29E] hover:text-[#1C1917] font-['DM_Mono'] text-xs z-10 bg-white/80 px-2 py-0.5 rounded-sm">
          ✕ Tutup
        </button>
        <div class="w-full aspect-square overflow-hidden bg-[#E2DDD6] mb-4">
          <img :src="previewUrl" class="w-full h-full object-cover filter sepia-[6%] contrast-[1.03]" alt="Preview Polaroid" />
        </div>
        <div class="text-center">
          <p class="font-['Cormorant_Garamond'] italic font-medium text-[13px] text-[#57534E]">
            Wedding of<br>
            <span class="text-base font-semibold not-italic tracking-wide block mt-1 text-[#1C1917]">Wildan & Deva</span>
          </p>
          <div class="h-px w-8 bg-[#E2DDD6] mx-auto my-2"></div>
          <p class="font-['Josefin_Sans'] text-[8px] uppercase tracking-[0.2em] text-[#7C3D20] font-semibold">
            ✦ Photo Booth ✦
          </p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGoogleDrive } from '../composables/useGoogleDrive'
import OrnamentDivider from '../components/OrnamentDivider.vue'

const date = import.meta.env.VITE_WEDDING_DATE || '12 Juli 2025'
const location = import.meta.env.VITE_WEDDING_LOCATION || 'Surabaya, Jawa Timur'

const { fetchRecentPhotos } = useGoogleDrive()
const recentPhotos = ref([])
const isLoading = ref(true)
const previewUrl = ref(null)

onMounted(async () => {
  try {
    const drivePhotos = await fetchRecentPhotos()
    const localPhotos = JSON.parse(localStorage.getItem('recent_photos') || '[]')
    
    if (drivePhotos && drivePhotos.length > 0) {
      recentPhotos.value = drivePhotos
    } else {
      recentPhotos.value = localPhotos
    }
  } catch (err) {
    console.error('Gagal memuat galeri:', err)
    recentPhotos.value = JSON.parse(localStorage.getItem('recent_photos') || '[]')
  } finally {
    isLoading.value = false
  }
})

const getRotationStyle = (index) => {
  const angles = [-3, 2, -1, 3, -2, 1]
  const angle = angles[index % angles.length]
  return {
    transform: `rotate(${angle}deg)`
  }
}

const openPreviewModal = (url) => {
  previewUrl.value = url
}
</script>

<style scoped>
.scrollbar-hidden::-webkit-scrollbar {
  display: none;
}
.scrollbar-hidden {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.polaroid-thumb {
  position: relative;
}
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}
</style>
