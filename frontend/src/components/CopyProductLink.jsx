import { useEffect, useId, useRef, useState } from 'react'
import styles from './CopyProductLink.module.css'

export default function CopyProductLink({ productId }) {
  const [status, setStatus] = useState('idle')
  const inputId = useId()
  const buttonRef = useRef(null)
  const inputRef = useRef(null)
  const link = `https://t.me/SolanoParfume_bot?startapp=product_${productId}`

  useEffect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => setStatus('idle'), 2200)
    return () => clearTimeout(timer)
  }, [status])

  useEffect(() => {
    if (status === 'manual') inputRef.current?.focus()
  }, [status])

  function closeManual() {
    setStatus('idle')
    buttonRef.current?.focus()
  }

  async function copyLink() {
    setStatus('copying')
    try {
      await navigator.clipboard.writeText(link)
      setStatus('copied')
    } catch {
      // Offer manual copying if this Telegram webview denies clipboard access.
      setStatus('manual')
    }
  }

  return (
    <div className={styles.container} onKeyDown={event => {
      if (event.key === 'Escape' && status === 'manual') closeManual()
    }}>
      <button ref={buttonRef} type="button" className={styles.button} aria-label="Скопировать ссылку на аромат" title="Скопировать ссылку" onClick={copyLink} disabled={status === 'copying'}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {status === 'copied' ? <path d="m5 12 4 4L19 6" /> : <>
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </>}
        </svg>
      </button>
      <span className={styles.status} role="status" aria-live="polite">
        {status === 'copied' ? 'Ссылка скопирована' : ''}
      </span>
      {status === 'manual' && (
        <div className={styles.manual}>
          <button type="button" className={styles.close} aria-label="Закрыть ссылку" onClick={closeManual}>×</button>
          <label htmlFor={inputId}>Ссылка на аромат</label>
          <p>Автокопирование недоступно. Скопируйте выделенную ссылку вручную.</p>
          <input ref={inputRef} id={inputId} name="product-link" type="text" autoComplete="off" spellCheck={false} value={link} readOnly onFocus={event => event.target.select()} onClick={event => event.target.select()} />
        </div>
      )}
    </div>
  )
}
