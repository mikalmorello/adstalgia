// The only place the site writes anything: an ad a reader sends in. See firestore.rules.
import { DATABASE, DOCUMENTS } from './ads.js'
import { submission } from './submission.js'

// A Firestore record holds 1 MB at most. The rules refuse a photo over 900,000 bytes.
const MAX_BYTES = 900000
const SIDES = [2400, 2000, 1600, 1200]

export class PhotoError extends Error {}

// Redraws the photo smaller, which also drops its hidden details, such as where it was taken.
async function shrink(file) {
  let picture
  try {
    picture = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    throw new PhotoError()
  }
  for (const side of SIDES) {
    const scale = Math.min(1, side / Math.max(picture.width, picture.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(picture.width * scale))
    canvas.height = Math.max(1, Math.round(picture.height * scale))
    const context = canvas.getContext('2d')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(picture, 0, 0, canvas.width, canvas.height)
    const jpeg = await new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.82))
    if (jpeg && jpeg.size <= MAX_BYTES) return jpeg
  }
  throw new PhotoError()
}

const base64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result.split(',')[1])
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })

export async function sendAd({ photo, about, comic, credit }) {
  const jpeg = await base64(await shrink(photo))
  const id = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('')
  const response = await fetch(`${DATABASE}:commit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submission(DOCUMENTS, id, { photo: jpeg, about, comic, credit })),
  })
  if (!response.ok) throw new Error(`Database answered ${response.status}`)
}
