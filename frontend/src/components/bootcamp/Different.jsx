import { useEffect, useRef, useState } from 'react'
import { differentPoints } from '../../data/content'

const differentStyles = `
.wd2-section {
  color:#1a1a2e;
  background:#f5f6ff;
  padding:4rem 1rem;
  position:relative;
}

.wd2-section:before {
  content:"";
  opacity:.3;
  pointer-events:none;
  background-image:linear-gradient(#d6d8f5 1px,#0000 1px),linear-gradient(90deg,#d6d8f5 1px,#0000 1px);
  background-size:48px 48px;
  position:absolute;
  inset:0;
}

.wd2-inner {
  z-index:1;
  width:80%;
  margin:0 auto;
  position:relative;
}

.wd2-header {
  text-align:left;
  margin-bottom:36px;
}

.wd2-eyebrow {
  align-items:center;
  gap:12px;
  margin-bottom:16px;
  display:flex;
}

.wd2-eyebrow-line {
  background:#feb122;
  border-radius:2px;
  flex-shrink:0;
  width:36px;
  height:2px;
}

.wd2-eyebrow-text {
  letter-spacing:.22em;
  text-transform:uppercase;
  color:#feb122;
  font-size:16px;
  font-weight:700;
}

.wd2-heading {
  color:#1d204b;
  margin:0 0 14px;
  font-size:38px;
  line-height:1.15;
}

.wd2-heading-accent {
  color:#1767be;
}

.wd2-grid {
  grid-template-columns:repeat(3,1fr);
  gap:16px;
  display:grid;
}

.wd2-card {
  border:1px solid var(--wd2-border);
  opacity:0;
  transition:opacity .55s cubic-bezier(.22, 1, .36, 1) calc(var(--i) * 80ms), transform .55s cubic-bezier(.22, 1, .36, 1) calc(var(--i) * 80ms), box-shadow .22s ease, border-color .22s ease;
  background:#fff;
  border-radius:16px;
  align-items:flex-start;
  gap:18px;
  padding:28px 24px 26px;
  display:flex;
  position:relative;
  overflow:hidden;
  transform:translateY(30px);
}

.wd2-card.wd2-in {
  opacity:1;
  transform:translateY(0);
}

.wd2-card:hover {
  box-shadow:0 10px 36px #1a6dff17;
}

.wd2-card:before {
  content:"";
  transform-origin:0;
  border-radius:16px 16px 0 0;
  height:3px;
  transition:transform .3s;
  position:absolute;
  top:0;
  left:0;
  right:0;
  transform:scaleX(0);
}

.wd2-card:hover:before {
  transform:scaleX(1);
}

.wd2-card.wd2-blue:before {
  background:var(--wd2-blue);
}

.wd2-card.wd2-blue:hover {
  border-color:#1a6dff4d;
}

.wd2-card-num {
  letter-spacing:.05em;
  border-radius:8px;
  flex-shrink:0;
  justify-content:center;
  align-items:center;
  width:34px;
  height:34px;
  margin-top:2px;
  font-size:11px;
  font-weight:800;
  display:flex;
}

.wd2-card.wd2-blue .wd2-card-num {
  background:var(--wd2-blue-l);
  color:var(--wd2-blue-d);
}

.wd2-card-body {
  flex-direction:column;
  gap:5px;
  display:flex;
}

.wd2-card-tag {
  letter-spacing:.1em;
  text-transform:uppercase;
  font-size:11px;
  font-weight:700;
}

.wd2-card.wd2-blue .wd2-card-tag {
  color:var(--wd2-blue);
}

.wd2-card-title {
  color:#3f3f3f;
  margin:0;
  font-size:20px;
  font-weight:800;
  line-height:1.25;
}

.wd2-card-desc {
  color:#3f3f3f;
  margin:4px 0 0;
  font-size:16px;
  line-height:1.65;
}

.wd2-banner {
  background:var(--wd2-dark);
  opacity:0;
  transition:opacity .6s cubic-bezier(.22, 1, .36, 1) calc(var(--i) * 80ms), transform .6s cubic-bezier(.22, 1, .36, 1) calc(var(--i) * 80ms);
  border-radius:16px;
  grid-column:1/-1;
  padding:28px 36px;
  transform:translateY(30px);
}

.wd2-banner.wd2-in {
  opacity:1;
  transform:translateY(0);
}

.wd2-banner-quote {
  color:#e4ab01;
  border-left:3px solid #feb122;
  margin:0;
  padding-left:18px;
  font-size:16px;
  line-height:1.65;
}

.wd2-banner-quote strong {
  color:#fff;
}

.wd2-card:before {
  background:var(--wd2-blue)!important;
}

.wd2-card .wd2-card-num {
  background:var(--wd2-blue-l)!important;
  color:var(--wd2-blue-d)!important;
}

.wd2-card .wd2-card-tag {
  color:var(--wd2-blue)!important;
}

.wd2-card:hover {
  border-color:#1a6dff4d!important;
}

.wd2-card.wd2-gold:before {
  background:var(--wd2-blue)!important;
}

.wd2-card.wd2-gold .wd2-card-num {
  background:var(--wd2-blue-l)!important;
  color:var(--wd2-blue-d)!important;
}

.wd2-card.wd2-gold .wd2-card-tag {
  color:var(--wd2-blue)!important;
}

.wd2-card.wd2-gold:hover {
  border-color:#1a6dff4d!important;
}

:root {
  --wd2-blue:#1a6dff;
  --wd2-blue-l:#eef3ff;
  --wd2-blue-d:#0d4db3;
  --wd2-gold:#e9a230;
  --wd2-gold-l:#fef6e4;
  --wd2-dark:#0d1b2a;
  --wd2-body:#4a5568;
  --wd2-border:#e2e8f0;
  --wd2-bg:#f4f6fb;
}

@media (width<=1440px){
  .wd2-inner {
  width:85%;
}
}

@media (width<=1024px){
  .wd2-inner {
  width:95%;
}
}

@media (width<=860px){
  .wd2-grid {
  grid-template-columns:repeat(2,1fr);
}
  .wd2-banner {
  padding:24px;
}
}

@media (width<=868px){
  .wd2-heading {
  font-size:32px;
}
}

@media (width<=568px){
  .wd2-inner {
  width:100%;
}
  .wd2-grid {
  grid-template-columns:1fr;
  gap:12px;
}
  .wd2-card,.wd2-banner {
  padding:22px 18px;
}
}
`

export default function Different() {
  const [revealedCards, setRevealedCards] = useState([])
  const cardRefs = useRef([])

  useEffect(() => {
    const observers = cardRefs.current.map((cardEl, index) => {
      if (!cardEl) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealedCards((prev) => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.12 }
      )

      observer.observe(cardEl)
      return observer
    })

    return () => {
      observers.forEach((obs) => obs && obs.disconnect())
    }
  }, [])

  return (
    <>
      <style>{differentStyles}</style>
      <section className="wd2-section">
      <div className="wd2-inner">
        <div className="wd2-header">
          <div className="wd2-eyebrow">
            <div className="wd2-eyebrow-line" />
            <span className="wd2-eyebrow-text">WHAT&apos;S INSIDE</span>
          </div>
          <h2 className="wd2-heading">
            What Makes It <span className="wd2-heading-accent">Different</span>
            <br />
            From Other Offline Classes
          </h2>
        </div>

        <div className="wd2-grid">
          {differentPoints.map((item, index) => (
            <div
              key={item.number}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className={`wd2-card ${item.color} ${revealedCards.includes(index) ? 'wd2-in' : ''}`}
              style={{ '--i': index }}
            >
              <div className="wd2-card-num">{item.number}</div>
              <div className="wd2-card-body">
                <span className="wd2-card-tag">{item.tag}</span>
                <h3 className="wd2-card-title">{item.title}</h3>
                <p className="wd2-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}

          <div
            ref={(el) => {
              cardRefs.current[5] = el
            }}
            className={`wd2-banner ${revealedCards.includes(5) ? 'wd2-in' : ''}`}
            style={{ '--i': 5 }}
          >
            <p className="wd2-banner-quote">
              At CoreBTR Bootcamp - <strong>We guide you all the way until you achieve your goal</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
