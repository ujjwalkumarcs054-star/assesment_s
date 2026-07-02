import { useState } from 'react'
import GetAppModal from './GetAppModal'
import ChatBotPopup from './ChatBotPopup'
import { appLinks } from '../data/content'

const floatingStyles = `
.get-app-drawer {
  z-index: 1100;
  align-items: stretch;
  display: flex;
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
}

.get-app-tab {
  cursor: pointer;
  color: #1d204b;
  background: #f5b731;
  border: none;
  letter-spacing: .03em;
  white-space: nowrap;
  border-radius: 18px 0 0 18px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 12px 10px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.14em;
  text-decoration: none;
  transition: background .2s, box-shadow .2s, padding .2s;
  display: flex;
  flex-shrink: 0;
}

.get-app-tab:hover {
  color: #fff;
  background: #1767be;
  box-shadow: -6px 0 24px #0078d466;
}

.get-app-drawer--open .get-app-tab {
  color: #1d204b;
  background: #f5b731;
  border-radius: 14px 0 0 14px;
  align-self: center;
  gap: 0;
  width: 34px;
  min-height: 52px;
  padding: 12px 8px;
}

.get-app-drawer--open .get-app-tab:hover {
  color: #1d204b;
  background: #f0ad28;
  box-shadow: -4px 0 16px #0000001f;
}

.get-app-drawer--open .get-app-tab__text,
.get-app-drawer--open .get-app-tab__icon--phone,
.get-app-drawer--open .get-app-tab__icon--chevron-up {
  display: none;
}

.get-app-drawer--open .get-app-tab__icon--chevron-right {
  display: block;
}

.get-app-tab__icon--chevron-right {
  display: none;
}

.get-app-tab__text {
  text-transform: uppercase;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
}

.get-app-tab__icon {
  flex-shrink: 0;
}

@media (width <= 568px) {
  .get-app-tab {
    padding: 12px 6px;
    font-size: 10px;
    gap: 8px;
  }

  .get-app-drawer--open .get-app-tab {
    width: 30px;
    min-height: 48px;
    padding: 10px 6px;
  }
}

.floating-actions {
  z-index: 1000;
  pointer-events: none;
  position: fixed;
  bottom: 24px;
  left: 0;
  right: 0;
}

.floating-actions__inner {
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 100%;
  padding: 0 24px;
  display: flex;
}

.floating-actions__btn {
  pointer-events: auto;
  cursor: pointer;
  border: none;
  border-radius: 999px;
  color: #1d204b;
  background-color: #FEB122;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.25s ease, color 0.25s ease;
  display: inline-flex;
}

.floating-actions__btn:hover {
 color: #0f0f0f;
  transform: translateY(-2px);
}

.floating-actions__btn--interest {
  color: #1d204b
  background: #feb122;
 
}

.floating-actions__btn--interest:hover {
  color: #fff;
  background: #0f4f96;
  box-shadow: 0 10px 28px #1767be73;
}

@media (width <= 568px) {
  .floating-actions {
    bottom: 16px;
  }

  .floating-actions__inner {
    padding: 0 16px;
  }

  .floating-actions__btn {
    padding: 12px 18px;
    font-size: 13px;
  }
}
`

function ChevronRightIcon() {
  return (
    <svg
      className="get-app-tab__icon get-app-tab__icon--chevron-right"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg
      className="get-app-tab__icon get-app-tab__icon--phone"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  )
}

function ChevronUpIcon() {
  return (
    <svg
      className="get-app-tab__icon get-app-tab__icon--chevron-up"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 15l-6-6-6 6" />
    </svg>
  )
}

export default function FloatingButtons() {
  const [isAppModalOpen, setIsAppModalOpen] = useState(false)

  return (
    <>
      <style>{floatingStyles}</style>
      <div className={`get-app-drawer${isAppModalOpen ? ' get-app-drawer--open' : ''}`}>
        <button
          type="button"
          className="get-app-tab"
          aria-label={isAppModalOpen ? 'Close app download panel' : 'Get the app'}
          aria-expanded={isAppModalOpen}
          onClick={() => setIsAppModalOpen((open) => !open)}
        >
          <PhoneIcon />
          <span className="get-app-tab__text">GET THE APP</span>
          <ChevronUpIcon />
          <ChevronRightIcon />
        </button>
        <GetAppModal
          isOpen={isAppModalOpen}
          onClose={() => setIsAppModalOpen(false)}
          qrCodeUrl={appLinks.qrCodeUrl}
          appStoreUrl={appLinks.appStore}
          playStoreUrl={appLinks.playStore}
        />
      </div>
      <div className="floating-actions" aria-label="Quick actions">
        <div className="floating-actions__inner">
          <a href="#" className="floating-actions__btn floating-actions__btn--interest">
            Interested in CoreBTR ?
          </a>
          <ChatBotPopup />
        </div>
      </div>
    </>
  )
}
