import { useId, useRef, useState } from 'react'
import { ImagePlus, Lock, X } from 'lucide-react'

const MAX_BYTES = 10 * 1024 * 1024
const MAX_SIDE = 512
const JPEG_QUALITY = 0.88

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error ?? new Error('Could not read file'))
    reader.readAsDataURL(file)
  })
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not decode image'))
    image.src = src
  })
}

// Centre-crops to a square and downscales so the card's PNG export stays light.
async function toSquareJpeg(file) {
  const image = await loadImage(await readAsDataUrl(file))
  const side = Math.min(image.naturalWidth, image.naturalHeight)
  if (!side) throw new Error('Empty image')
  const target = Math.min(MAX_SIDE, side)
  const canvas = document.createElement('canvas')
  canvas.width = target
  canvas.height = target
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#04040d' // JPEG has no alpha: flatten transparent PNGs onto the app's void colour.
  ctx.fillRect(0, 0, target, target)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(
    image,
    (image.naturalWidth - side) / 2,
    (image.naturalHeight - side) / 2,
    side,
    side,
    0,
    0,
    target,
    target,
  )
  return canvas.toDataURL('image/jpeg', JPEG_QUALITY)
}

export default function PhotoPicker({ photo, onChange, onError }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [busy, setBusy] = useState(false)
  const hintId = useId()

  async function handleFile(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      onError('That’s not an image. Try a JPG or PNG.')
      return
    }
    if (file.size > MAX_BYTES) {
      onError('Image is over 10 MB. Pick a smaller one.')
      return
    }
    setBusy(true)
    try {
      onChange(await toSquareJpeg(file))
    } catch (error) {
      console.error('Photo processing failed', error)
      onError('Couldn’t read that image. Try another.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex items-center gap-4">
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragEnter={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragOver={(event) => {
            event.preventDefault()
            event.dataTransfer.dropEffect = 'copy'
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragging(false)
            handleFile(event.dataTransfer.files?.[0])
          }}
          aria-label={photo ? 'Change agent photo' : 'Add agent photo (optional)'}
          aria-describedby={hintId}
          aria-busy={busy}
          className={`photo-tile group relative grid size-24 cursor-pointer place-items-center overflow-hidden rounded-xl sm:size-28 ${
            dragging ? 'is-dragging' : ''
          } ${photo ? 'has-photo' : ''}`}
        >
          {photo ? (
            <>
              <img src={photo} alt="" className="size-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-void/60 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                Change
              </span>
            </>
          ) : (
            <span className="flex flex-col items-center gap-1.5 text-white/55 transition group-hover:text-white">
              <ImagePlus className={`size-6 ${busy ? 'animate-pulse' : ''}`} />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
                {busy ? 'Reading' : dragging ? 'Drop it' : 'Add'}
              </span>
            </span>
          )}
          <span className="photo-tile-corners" aria-hidden="true" />
        </button>
        {photo && (
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove agent photo"
            className="absolute -right-2 -top-2 grid size-6 cursor-pointer place-items-center rounded-full bg-white text-void shadow-lg transition hover:bg-holo-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-holo-cyan"
          >
            <X className="size-3.5" strokeWidth={3} />
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            handleFile(event.target.files?.[0])
            event.target.value = ''
          }}
        />
      </div>

      <div id={hintId} className="min-w-0 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-white/45">
        <p className="font-bold text-white/80">Agent photo (optional)</p>
        <p className="mt-1">Drop or click · Square crop · Max 10 MB</p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-marker/80">
          <Lock className="size-3" />
          Stays in your browser
        </p>
      </div>
    </div>
  )
}
