import { ref } from 'vue'

export function useGoogleDrive() {
  const isUploading = ref(false)
  const uploadError = ref(null)
  const uploadedUrl = ref(null)

  const FOLDER_NAME = import.meta.env.VITE_DRIVE_FOLDER_NAME || 'Photo Booth — Wildan & Deva'
  const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL

  async function uploadPolaroid(blob, fileName) {
    isUploading.value = true
    uploadError.value = null
    try {
      if (!SCRIPT_URL || SCRIPT_URL === 'your_google_script_url' || SCRIPT_URL.trim() === '') {
        throw new Error("URL Google Apps Script belum diatur di file .env.")
      }

      if (SCRIPT_URL.includes('/drive/folders/') || SCRIPT_URL.includes('drive.google.com')) {
        throw new Error("Format URL Google Apps Script salah. Anda memasukkan Link Folder Google Drive. Pastikan memasukkan Web App URL hasil Deploy Apps Script (format: https://script.google.com/macros/s/.../exec).")
      }

      const reader = new FileReader()
      const base64 = await new Promise((resolve) => {
        reader.onloadend = () => resolve(reader.result)
        reader.readAsDataURL(blob)
      })

      const res = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({
          image: base64,
          fileName: fileName
        })
      })

      if (!res.ok) throw new Error("Upload gagal melalui Apps Script")
      const data = await res.json()
      if (data.status === 'error') throw new Error(data.message)
      
      uploadedUrl.value = data.url
    } catch (e) {
      uploadError.value = e.message || e
    } finally {
      isUploading.value = false
    }
  }

  async function fetchRecentPhotos() {
    const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY
    if (!API_KEY || API_KEY === 'your_google_api_key') {
      console.warn("API Key Google Drive belum diatur atau masih menggunakan placeholder.")
      return []
    }

    try {
      // 1. Dapatkan folder ID terlebih dahulu (caching di localStorage)
      let folderId = localStorage.getItem('gdrive_folder_id')
      if (!folderId) {
        const folderQ = `mimeType='application/vnd.google-apps.folder' and name='${FOLDER_NAME}' and trashed=false`
        const folderRes = await fetch(
          `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(folderQ)}&key=${API_KEY}`
        )
        if (!folderRes.ok) throw new Error('Gagal mengakses list folder Google Drive')
        const folderData = await folderRes.json()
        if (folderData.files && folderData.files.length > 0) {
          folderId = folderData.files[0].id
          localStorage.setItem('gdrive_folder_id', folderId)
        } else {
          throw new Error('Folder tidak ditemukan di Google Drive')
        }
      }

      // 2. Ambil list file di dalam folder tersebut
      const fileQ = `'${folderId}' in parents and mimeType='image/png' and trashed=false`
      const filesRes = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(fileQ)}&orderBy=createdTime+desc&pageSize=12&fields=files(id,name,createdTime)&key=${API_KEY}`
      )
      if (!filesRes.ok) throw new Error('Gagal mengambil daftar file di Google Drive')
      const filesData = await filesRes.json()
      
      // Map file ke URL thumbnail publik yang cepat dan dapat diakses siapa saja
      return (filesData.files || []).map(file => ({
        id: file.id,
        url: `https://drive.google.com/thumbnail?sz=w600&id=${file.id}`,
        createdTime: file.createdTime
      }))
    } catch (e) {
      console.error('Error fetching recent photos from Google Drive:', e)
      return []
    }
  }

  return { isUploading, uploadError, uploadedUrl, uploadPolaroid, fetchRecentPhotos }
}
