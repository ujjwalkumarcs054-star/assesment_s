import { useEffect } from 'react'

const modalStyles = `
.get-app-modal {
  background: #fff;
  border: 1px solid #e8ecf4;
  border-right: none;
  border-radius: 20px 0 0 20px;
  width: 264px;
  padding: 30px 26px 24px;
  text-align: center;
  pointer-events: auto;
  flex-shrink: 0;
  box-shadow: -8px 0 32px #00000024;
}

.get-app-modal__header {
  margin-bottom: 22px;
}

.get-app-modal__eyebrow {
  color: #3f3f3f;
  margin-bottom: 2px;
  font-size: 13px;
  font-weight: 00;
  line-height: 1.4;
}

.get-app-modal__title {
  color: #1d204b;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.15;
}

.get-app-modal__qr-wrap {
  background: #f4f7fb;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  justify-content: center;
  align-items: center;
  width: 120px;
  height: 120px;
  margin: 0 auto;
  padding: 14px;
  display: flex;
}

.get-app-modal__qr {
  object-fit: contain;
  width: 100%;
  height: 100%;
  display: block;
}

.get-app-modal__hint {
  color: #94a3b8;
  margin: 12px 0 20px;
  font-size: 11px;
  line-height: 1.4;
}

.get-app-modal__divider {
  color: #94a3b8;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  display: flex;
}

.get-app-modal__divider::before,
.get-app-modal__divider::after {
  content: "";
  background: #e2e8f0;
  flex: 1;
  height: 1px;
}

.get-app-modal__stores {
  flex-direction: column;
  gap: 10px;
  display: flex;
}

.get-app-modal__store-btn {
  cursor: pointer;
  color: #fff;
  letter-spacing: .02em;
  background: #1d204b;
  border: none;
  border-radius: 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 40px;
  padding: 10px 14px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background .2s, transform .15s;
  display: flex;
}

.get-app-modal__store-btn:hover {
  background: #0f4f96;
  transform: translateY(-1px);
}

@media (width <= 568px) {
  .get-app-modal {
    width: min(264px, calc(100vw - 40px));
    padding: 24px 20px 20px;
  }

  .get-app-modal__title {
    font-size: 22px;
  }

  .get-app-modal__qr-wrap {
    width: 168px;
    height: 168px;
  }
}
`

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function PlayStoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814 13.792 12 3.61 22.186a1.38 1.38 0 0 1-.247-.236 1.364 1.364 0 0 1-.233-.75V2.8c0-.28.082-.547.233-.75a1.38 1.38 0 0 1 .246-.236zm1.47 20.095 9.448-5.46-3.197-3.196-6.251 8.656zm11.264-5.46 3.18 1.836a1.38 1.38 0 0 0 .247-.236 1.364 1.364 0 0 0 .233-.75V5.606a1.364 1.364 0 0 0-.233-.75 1.38 1.38 0 0 0-.247-.236l-3.18 1.836-3.197 3.196 3.197 3.197zM5.079 2.8v18.4l9.448-9.2L5.079 2.8z" />
    </svg>
  )
}

export default function GetAppModal({ isOpen, onClose, qrCodeUrl, appStoreUrl, playStoreUrl }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      <style>{modalStyles}</style>
      <div
        className="get-app-modal"
        role="dialog"
        aria-modal="false"
        aria-labelledby="get-app-modal-title"
      >
        <div className="get-app-modal__header">
          <p className="get-app-modal__eyebrow">Scan to get the</p>
          <h2 className="get-app-modal__title" id="get-app-modal-title">
            CoreBTR App
          </h2>
        </div>

        <div className="get-app-modal__qr-wrap">
          <img
            className="get-app-modal__qr"
            src={qrCodeUrl}
            alt="QR code to download CoreBTR app"
          />
        </div>

        <p className="get-app-modal__hint">Point your camera at the QR code</p>

        <div className="get-app-modal__divider">OR</div>

        <div className="get-app-modal__stores">
          <a
            href={appStoreUrl}
            className="get-app-modal__store-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppleIcon />
            App Store
          </a>
          <a
            href={playStoreUrl}
            className="get-app-modal__store-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <PlayStoreIcon />
            Google Play
          </a>
        </div>
      </div>
    </>
  )
}
