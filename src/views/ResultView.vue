<template>
  <div class="min-h-screen bg-[#F5F0E8] flex flex-col items-center justify-center p-6 relative">
    <h2 class="font-['Cormorant_Garamond'] text-3xl italic text-[#1C1917] mb-8">
      Foto Kamu Sudah Siap!
    </h2>

    <div class="mb-8">
      <PolaroidCard 
        ref="polaroidComponent"
        :photoData="store.photoData"
      />
    </div>

    <p class="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#A8A29E] mb-4">
      Bagikan kenangan ini:
    </p>

    <div class="flex flex-col w-full max-w-xs gap-3">
      <!-- Share Button (WA/IG) -->
      <button 
        @click="shareSocial" 
        :disabled="isRendering"
        class="bg-[#7C3D20] text-white py-3.5 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase hover:bg-[#5C2D14] transition-all flex items-center justify-center gap-2 shadow-sm transform hover:scale-[0.98] disabled:opacity-50"
      >
        <span v-if="isRendering">Mempersiapkan...</span>
        <template v-else>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186l5.57 3.285m-5.57-3.285l5.57-3.285M13.5 18.625a2.25 2.25 0 100 2.186m0-2.186l-5.57-3.285m5.57 3.285l5.57-3.285M13.5 5.375a2.25 2.25 0 100 2.186" />
          </svg>
          Bagikan ke WA / Instagram
        </template>
      </button>

      <!-- Download Button -->
      <button 
        @click="downloadLocal" 
        :disabled="isRendering"
        class="bg-transparent border border-[#7C3D20] text-[#7C3D20] py-3.5 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase hover:bg-[#FDFAF5] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <span v-if="isRendering">Mempersiapkan...</span>
        <template v-else>
          <span>↓</span> Download ke HP
        </template>
      </button>


      
      <!-- Reset/Restart Button -->
      <button 
        @click="resetAndRestart"
        class="text-[#57534E] py-3 font-['DM_Mono'] text-[10px] tracking-widest uppercase hover:text-[#1C1917] transition-all flex items-center justify-center gap-2 mt-2"
      >
        <span>✦</span> Ambil Foto Lagi
      </button>
    </div>

    <OrnamentDivider class="w-full max-w-xs my-8" />
    
    <p class="font-['DM_Mono'] text-[9px] uppercase tracking-widest text-[#A8A29E]">
      Wedding of Wildan & Deva · 2025
    </p>

    <!-- Share Guide Modal for non-supported browsers -->
    <div v-if="showShareModal" class="fixed inset-0 bg-[#1C1917]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div class="bg-[#FDFAF5] max-w-sm w-full p-8 border border-[#E2DDD6] shadow-xl relative animate-fade-in">
        <button @click="showShareModal = false" class="absolute top-4 right-4 text-[#A8A29E] hover:text-[#1C1917] font-['DM_Mono'] text-xs">
          ✕ Tutup
        </button>
        
        <h3 class="font-['Cormorant_Garamond'] text-2xl italic text-[#1C1917] mb-4">
          Cara Membagikan Foto
        </h3>
        
        <div class="space-y-4 font-['Lora'] text-xs text-[#57534E] leading-relaxed mb-6">
          <div class="flex gap-3">
            <span class="font-['DM_Mono'] text-[#7C3D20] font-bold">1.</span>
            <p>Klik tombol <strong>Download ke HP</strong> di bawah untuk menyimpan gambar ke galeri.</p>
          </div>
          <div class="flex gap-3">
            <span class="font-['DM_Mono'] text-[#7C3D20] font-bold">2.</span>
            <p>Buka WhatsApp (pilih <strong>Status Saya</strong>) or Instagram (pilih <strong>Instastory</strong>).</p>
          </div>
          <div class="flex gap-3">
            <span class="font-['DM_Mono'] text-[#7C3D20] font-bold">3.</span>
            <p>Pilih foto polaroid dari galeri dan unggah! Bagikan kebahagiaan pernikahan kami ✦</p>
          </div>
        </div>

        <div class="space-y-3">
          <button 
            @click="downloadLocal(); showShareModal = false" 
            class="w-full bg-[#7C3D20] text-white py-3.5 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase hover:bg-[#5C2D14] transition-all flex items-center justify-center gap-2"
          >
            <span>↓</span> Download Polaroid
          </button>
          
          <a 
            :href="whatsappTextUrl" 
            target="_blank" 
            class="w-full border border-[#E2DDD6] text-[#1C1917] py-3 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase hover:bg-[#FDFAF5] transition-all flex items-center justify-center gap-2 text-center"
          >
            <span>💬</span> Undang Teman via WhatsApp
          </a>
        </div>
      </div>
    </div>

    <UploadNotice 
      :show="showNotice" 
      :status="noticeStatus" 
      :message="noticeMessage" 
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePhotoboothStore } from '../stores/photobooth'
import { useCanvas } from '../composables/useCanvas'
import { useGoogleDrive } from '../composables/useGoogleDrive'
import PolaroidCard from '../components/PolaroidCard.vue'
import OrnamentDivider from '../components/OrnamentDivider.vue'
import UploadNotice from '../components/UploadNotice.vue'

const store = usePhotoboothStore()
const router = useRouter()
const { renderPolaroid, isRendering } = useCanvas()
const { uploadPolaroid, isUploading, uploadError, uploadedUrl } = useGoogleDrive()

const polaroidComponent = ref(null)
const showNotice = ref(false)
const noticeStatus = ref('loading')
const noticeMessage = ref('')

// Social sharing states
const showShareModal = ref(false)
const canUseWebShare = ref(false)

onMounted(() => {
  if (!store.photoData) {
    router.replace('/')
    return
  }
  
  // Check if Web Share API with files support is available
  try {
    if (navigator.share && navigator.canShare) {
      const testFile = new File([new Blob([''], { type: 'image/png' })], 'a.png', { type: 'image/png' })
      canUseWebShare.value = navigator.canShare({ files: [testFile] })
    }
  } catch (e) {
    canUseWebShare.value = false
  }

  // Auto-render to cache the blob, save locally, and auto-upload to Google Drive
  setTimeout(async () => {
    const blob = await getBlob()
    if (blob) {
      await autoUploadToDrive(blob)
    }
  }, 600)
})

const getBlob = async () => {
  if (store.finalPolaroid) return store.finalPolaroid
  if (!polaroidComponent.value?.polaroidRef) return null
  const blob = await renderPolaroid(polaroidComponent.value.polaroidRef)
  if (blob) store.finalPolaroid = blob
  return blob
}

const downloadLocal = async () => {
  const blob = await getBlob()
  if (!blob) return
  
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `photobooth_wildan_deva_${Date.now()}.png`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const shareSocial = async () => {
  try {
    const blob = await getBlob()
    if (!blob) {
      alert('Gagal mempersiapkan foto untuk dibagikan.')
      return
    }

    const fileName = `photobooth_wildan_deva_${Date.now()}.png`
    const file = new File([blob], fileName, { type: 'image/png' })

    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: 'Photo Booth - Wildan & Deva',
        text: 'Ini foto polaroid pernikahan Wildan & Deva! ✦'
      })
    } else {
      // Fallback if not supported
      showShareModal.value = true
    }
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.error('Share error:', err)
      showShareModal.value = true
    }
  }
}

const whatsappTextUrl = computed(() => {
  const text = `Halo! Lihat foto polaroid seru saya di pernikahan Wildan & Deva! Buat foto polaroidmu juga di: ${window.location.origin}`
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`
})

const autoUploadToDrive = async (blob) => {
  const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL
  if (!scriptUrl || scriptUrl === 'your_google_script_url' || scriptUrl.includes('/drive/folders/')) {
    console.warn("Auto-upload ke Google Drive dibatalkan karena kredensial Apps Script belum valid.")
    return
  }
  
  showNotice.value = true
  noticeStatus.value = 'loading'
  noticeMessage.value = 'Menyimpan ke Galeri Cloud...'
  
  const fileName = `photobooth_wildan_deva_${Date.now()}.png`
  await uploadPolaroid(blob, fileName)
  
  if (uploadError.value) {
    noticeStatus.value = 'error'
    noticeMessage.value = 'Gagal menyimpan ke cloud'
    setTimeout(() => { showNotice.value = false }, 3000)
  } else {
    noticeStatus.value = 'success'
    noticeMessage.value = 'Tersimpan di Galeri Cloud!'
    setTimeout(() => { showNotice.value = false }, 3000)
  }
}

const resetAndRestart = () => {
  store.reset()
  router.push('/')
}
</script>
