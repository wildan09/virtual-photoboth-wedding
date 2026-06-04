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
            class="border border-[#E2DDD6] py-3 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#1C1917] hover:bg-[#FDFAF5] transition-colors flex items-center justify-center gap-1.5"
          >
            <!-- Camera off icon -->
            <svg v-if="isKameraAktif" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
            </svg>
            <!-- Camera on icon -->
            <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
            </svg>
            {{ isKameraAktif ? 'Tutup Kamera' : 'Buka Kamera' }}
          </button>
          
          <!-- Upload fallback -->
          <label class="border border-[#E2DDD6] py-3 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#1C1917] hover:bg-[#FDFAF5] transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            Upload File
            <input type="file" accept="image/*" class="hidden" @change="handleUpload" />
          </label>
        </div>

        <button 
          v-if="isKameraAktif"
          @click="capture" 
          class="bg-[#7C3D20] text-white py-4 font-['Josefin_Sans'] text-xs tracking-[0.2em] uppercase mt-4 hover:bg-[#5C2D14] transition-all transform hover:scale-[0.98] flex items-center justify-center gap-2"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" fill="currentColor" />
          </svg>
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
