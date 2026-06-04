<template>
  <div class="min-h-screen bg-[#F5F0E8] flex flex-col items-center p-6 pb-20">
    <div class="w-full max-w-md flex flex-col h-full gap-6 mt-4">
      
      <button @click="$router.push('/')" class="self-start text-[#57534E] font-['DM_Mono'] text-xs flex items-center gap-2 hover:text-[#1C1917] transition-colors">
        <span>←</span> Kembali
      </button>

      <h2 class="font-['Cormorant_Garamond'] text-3xl italic text-[#1C1917]">
        Ambil Foto
      </h2>

      <div class="flex flex-col gap-4 flex-1">
        
        <!-- Camera Area -->
        <div class="relative w-full aspect-square bg-[#E2DDD6] flex flex-col items-center justify-center overflow-hidden">
          
          <video v-show="isKameraAktif" ref="videoRef" autoplay playsinline class="w-full h-full object-cover"></video>
          
          <!-- Switch/Flip Camera Button (Floating in top-right corner) -->
          <button 
            v-if="isKameraAktif"
            @click="switchCamera" 
            class="absolute top-4 right-4 z-30 bg-[#1C1917]/60 hover:bg-[#1C1917]/80 text-[#FDFAF5] p-2.5 rounded-full transition-colors flex items-center justify-center shadow-md backdrop-blur-xs active:scale-95"
            title="Ganti Posisi Kamera"
          >
            <svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
          </button>
          
          <!-- Flash overlay -->
          <div v-if="flash" class="absolute inset-0 bg-white z-20 transition-opacity duration-200" :class="flash ? 'opacity-100' : 'opacity-0'"></div>
          
          <div v-if="!isKameraAktif" class="text-[#A8A29E] flex flex-col items-center gap-2">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <span class="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase">Kamera Offline</span>
          </div>

        </div>

        <!-- Controls -->
        <div class="grid grid-cols-2 gap-4 mt-2">
          <button 
            @click="toggleCamera" 
            class="border border-[#E2DDD6] py-3 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#1C1917] hover:bg-[#FDFAF5] transition-colors"
          >
            {{ isKameraAktif ? 'Tutup Kamera' : 'Buka Kamera' }}
          </button>
          
          <!-- Upload fallback -->
          <label class="border border-[#E2DDD6] py-3 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#1C1917] hover:bg-[#FDFAF5] transition-colors text-center cursor-pointer">
            Upload File
            <input type="file" accept="image/*" class="hidden" @change="handleUpload" />
          </label>
        </div>

        <button 
          v-if="isKameraAktif"
          @click="capture" 
          class="bg-[#7C3D20] text-white py-4 font-['Josefin_Sans'] text-xs tracking-[0.2em] uppercase mt-4 hover:bg-[#5C2D14] transition-all transform hover:scale-[0.98]"
        >
          Jepret!
        </button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useCamera } from '../composables/useCamera'
import { usePhotoboothStore } from '../stores/photobooth'

const router = useRouter()
const store = usePhotoboothStore()
const { startCamera, stopCamera, takePhoto, switchCamera, isKameraAktif } = useCamera()

const videoRef = ref(null)
const flash = ref(false)

const toggleCamera = () => {
  if (isKameraAktif.value) {
    stopCamera()
  } else {
    startCamera(videoRef.value)
  }
}

const capture = () => {
  const photo = takePhoto()
  if (photo) {
    flash.value = true
    setTimeout(() => {
      flash.value = false
      store.photoData = photo
      stopCamera()
      router.push('/result')
    }, 200)
  }
}

const handleUpload = (e) => {
  const file = e.target.files[0]
  if (!file) return
  
  const reader = new FileReader()
  reader.onload = (event) => {
    store.photoData = event.target.result
    stopCamera()
    router.push('/result')
  }
  reader.readAsDataURL(file)
}

onBeforeUnmount(() => {
  stopCamera()
})
</script>
