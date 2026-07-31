import { del, get, set } from 'idb-keyval'

const SELECTED_IMAGES_KEY = 'selected-images'

export async function getStoredImages(): Promise<Blob[]> {
  const blobs = await get<Blob[]>(SELECTED_IMAGES_KEY)
  return blobs ?? []
}

export async function setStoredImages(blobs: Blob[]): Promise<void> {
  await set(SELECTED_IMAGES_KEY, blobs)
}

export async function clearStoredImages(): Promise<void> {
  await del(SELECTED_IMAGES_KEY)
}
