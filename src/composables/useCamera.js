import { ref } from 'vue'

export function useCamera() {
  const stream = ref(null)
  const isKameraAktif = ref(false)
  const videoElement = ref(null)

  async function startCamera(videoRef) {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      })
      stream.value = mediaStream
      videoElement.value = videoRef
      videoRef.srcObject = mediaStream
      isKameraAktif.value = true
    } catch (err) {
      console.error('Gagal akses kamera:', err)
      alert('Tidak dapat mengakses kamera. Pastikan izin diberikan.')
    }
  }

  function stopCamera() {
    if (stream.value) {
      stream.value.getTracks().forEach(track => track.stop())
      stream.value = null
      isKameraAktif.value = false
    }
  }

  function takePhoto() {
    if (!videoElement.value) return null
    const canvas = document.createElement('canvas')
    const minDim = Math.min(videoElement.value.videoWidth, videoElement.value.videoHeight)
    canvas.width = minDim
    canvas.height = minDim
    
    const ctx = canvas.getContext('2d')
    const startX = (videoElement.value.videoWidth - minDim) / 2
    const startY = (videoElement.value.videoHeight - minDim) / 2
    
    ctx.drawImage(
      videoElement.value,
      startX, startY, minDim, minDim,
      0, 0, minDim, minDim
    )
    
    return canvas.toDataURL('image/jpeg', 0.9)
  }

  return { startCamera, stopCamera, takePhoto, isKameraAktif }
}
