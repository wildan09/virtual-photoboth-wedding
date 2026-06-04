import html2canvas from 'html2canvas'
import { ref } from 'vue'

export function useCanvas() {
  const isRendering = ref(false)

  async function renderPolaroid(elementRef) {
    if (!elementRef) return null
    isRendering.value = true
    
    try {
      // Temporarily remove transform rotation for reliable capture
      const originalTransform = elementRef.style.transform
      elementRef.style.transform = 'none'
      
      const canvas = await html2canvas(elementRef, {
        scale: 2,
        useCORS: true,
        backgroundColor: null
      })
      
      // Restore rotation
      elementRef.style.transform = originalTransform
      
      // Save compressed version to local history
      try {
        const tempCanvas = document.createElement('canvas')
        const ctx = tempCanvas.getContext('2d')
        const targetWidth = 300
        const targetHeight = (canvas.height / canvas.width) * targetWidth
        tempCanvas.width = targetWidth
        tempCanvas.height = targetHeight
        
        ctx.drawImage(canvas, 0, 0, targetWidth, targetHeight)
        const compressedDataUrl = tempCanvas.toDataURL('image/jpeg', 0.75)
        
        const localPhotos = JSON.parse(localStorage.getItem('recent_photos') || '[]')
        // Check if this exact image is already saved to prevent duplicates
        if (!localPhotos.some(p => p.url === compressedDataUrl)) {
          localPhotos.unshift({
            id: `local_${Date.now()}`,
            url: compressedDataUrl,
            createdTime: new Date().toISOString()
          })
          // Limit to 12 recent photos
          localStorage.setItem('recent_photos', JSON.stringify(localPhotos.slice(0, 12)))
        }
      } catch (err) {
        console.error('Gagal menyimpan ke history lokal:', err)
      }
      
      return new Promise((resolve) => {
        canvas.toBlob((blob) => {
          resolve(blob)
        }, 'image/png')
      })
    } catch (err) {
      console.error('Render error:', err)
      return null
    } finally {
      isRendering.value = false
    }
  }

  return { renderPolaroid, isRendering }
}
