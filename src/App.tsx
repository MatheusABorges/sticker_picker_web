import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import './App.css'
import { defaultStickers } from './assets/defaults'
import { clearStoredImages, getStoredImages, setStoredImages } from './db'
import type { Sticker } from './types'

function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function App() {
  const [pool, setPool] = useState<Sticker[]>([])
  const [drawn, setDrawn] = useState<Sticker[]>([])
  const [count, setCount] = useState('3')
  const [viewing, setViewing] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const objectUrlsRef = useRef<string[]>([])

  const replacePool = (next: Sticker[], createdUrls: string[]) => {
    for (const url of objectUrlsRef.current) URL.revokeObjectURL(url)
    objectUrlsRef.current = createdUrls
    setPool(next)
  }

  useEffect(() => {
    let cancelled = false
    getStoredImages().then((blobs) => {
      if (cancelled) return
      if (blobs.length > 0) {
        const urls = blobs.map((blob) => URL.createObjectURL(blob))
        replacePool(
          urls.map((url, i) => ({ id: `stored-${i}`, url })),
          urls,
        )
      } else {
        setPool(defaultStickers)
      }
    })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    return () => {
      for (const url of objectUrlsRef.current) URL.revokeObjectURL(url)
    }
  }, [])

  const handleSelect = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (files.length === 0) return
    const urls = files.map((file) => URL.createObjectURL(file))
    replacePool(
      urls.map((url, i) => ({ id: `picked-${i}`, url })),
      urls,
    )
    setDrawn([])
    await setStoredImages(files)
  }

  const handleDraw = () => {
    const n = Number.parseInt(count, 10) || 0
    setDrawn(shuffle(pool).slice(0, Math.max(0, n)))
  }

  const handleClear = async () => {
    replacePool(defaultStickers, [])
    setDrawn([])
    await clearStoredImages()
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sticker Picker</h1>
      </header>

      <label className="field">
        Número de fotos a sortear
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
      </label>

      <div className="actions">
        <button type="button" onClick={() => fileInputRef.current?.click()}>
          Selecionar
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleSelect}
        />
        <button type="button" onClick={handleDraw}>
          Sortear
        </button>
        <button type="button" className="secondary" onClick={handleClear}>
          Limpar
        </button>
      </div>

      <p className="section-title">Imagens Selecionadas ({pool.length}):</p>
      <div className="strip">
        {pool.map((sticker) => (
          <img
            key={sticker.id}
            src={sticker.url}
            alt=""
            className="thumb"
            onClick={() => setViewing(sticker.url)}
          />
        ))}
      </div>

      <hr />

      <div className="drawn-list">
        {drawn.length === 0 ? (
          <p className="empty-state">Nenhuma figurinha sorteada ainda.</p>
        ) : (
          drawn.map((sticker) => (
            <img
              key={sticker.id}
              src={sticker.url}
              alt=""
              className="drawn-image"
              onClick={() => setViewing(sticker.url)}
            />
          ))
        )}
      </div>

      {viewing && (
        <div className="fullscreen" onClick={() => setViewing(null)}>
          <img src={viewing} alt="" />
        </div>
      )}
    </div>
  )
}

export default App
