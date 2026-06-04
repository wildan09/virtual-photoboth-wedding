import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePhotoboothStore = defineStore('photobooth', () => {
  const photoData = ref(null)
  const finalPolaroid = ref(null)

  function reset() {
    photoData.value = null
    finalPolaroid.value = null
  }

  return { photoData, finalPolaroid, reset }
})
