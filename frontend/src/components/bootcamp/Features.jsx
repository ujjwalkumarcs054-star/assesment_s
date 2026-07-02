import { useEffect, useRef, useState } from 'react'
import DoctorHighlighter from '../DoctorHighlighter'
import { featureSlides } from '../../data/content'
import { useFeaturesReveal } from '../../hooks/useScrollReveal'

const featuresStyles = `
.bootcamp-features-container {
  background:#fff;
  width:100%;
}

.bootcamp-features-sections {
  padding:72px 0 80px;
}

.bootcamp-features-what-you-get {
  width:80%;
  margin:0 auto;
}

.bfc-header {
  opacity:0;
  margin-bottom:56px;
  transition:opacity .6s,transform .6s;
  transform:translateY(32px);
}

.bfc-header.bfc-visible {
  opacity:1;
  transform:translateY(0);
}

.bootcamp-features-eyebrow {
  align-items:center;
  gap:12px;
  margin-bottom:18px;
  display:flex;
}

.bootcamp-features-eyebrow-line {
  background:#feb122;
  border-radius:2px;
  flex-shrink:0;
  width:36px;
  height:2px;
}

.bootcamp-features-eyebrow-text {
  letter-spacing:.22em;
  color:#feb122;
  text-transform:uppercase;
  font-size:13px;
  font-weight:800;
}

.bootcamp-features-section-heading {
  color:#1d204b;
  margin:0 0 20px;
  font-size:38px;
  font-weight:800;
  line-height:1.15;
}

.bootcamp-features-section-heading span {
  color:#1767be;
}

.bootcamp-features-lead {
  color:#3f3f3f;
  max-width:860px;
  margin:0;
  font-size:16px;
  line-height:1.6;
}

.bfc-split-panel {
  opacity:0;
  grid-template-columns:1fr 740px;
  align-items:start;
  gap:48px;
  transition:opacity .65s .15s,transform .65s .15s;
  display:grid;
  transform:translateY(36px);
}

.bfc-split-panel.bfc-visible {
  opacity:1;
  transform:translateY(0);
}

.bfc-pointers {
  flex-direction:column;
  gap:6px;
  display:flex;
}

.bfc-pointer-item {
  cursor:pointer;
  text-align:left;
  background:0 0;
  border:none;
  border-left:3px solid #0000;
  border-radius:14px;
  align-items:flex-start;
  gap:16px;
  width:100%;
  padding:18px 16px;
  transition:background .22s,box-shadow .22s;
  display:flex;
  position:relative;
}

.bfc-pointer-item:hover {
  background:#f5f8ff;
}

.bfc-pointer-active {
  border-left-color:#feb122;
  box-shadow:0 4px 20px #1d204b14;
  background:#fffbd5!important;
}

.bfc-pointer-chip {
  background:#e8effa;
  border-radius:50%;
  flex-shrink:0;
  justify-content:center;
  align-items:center;
  width:40px;
  height:40px;
  margin-top:1px;
  transition:background .22s,box-shadow .22s;
  display:flex;
}

.bfc-pointer-active .bfc-pointer-chip {
  background:#feb122;
  box-shadow:0 4px 14px #feb12266;
}

.bfc-pointer-num {
  color:#1d204b;
  font-size:12px;
  font-weight:900;
  line-height:1;
}

.bfc-pointer-content {
  flex:1;
  min-width:0;
}

.bfc-pointer-title-row {
  justify-content:space-between;
  align-items:flex-start;
  gap:8px;
  margin-bottom:6px;
  display:flex;
}

.bfc-pointer-title {
  color:#1d204b;
  flex:1;
  margin:0;
  font-size:16px;
  font-weight:800;
  line-height:1.3;
  transition:color .2s;
}

.bfc-pointer-active .bfc-pointer-title {
  color:#1767be;
}

.bfc-pointer-arrow {
  color:#c0c8e0;
  flex-shrink:0;
  margin-top:2px;
  transition:color .2s,transform .2s;
}

.bfc-arrow-active {
  transform:translate(3px);
  color:#1767be!important;
}

.bfc-pointer-body {
  color:#5a5a7a;
  margin:0;
  font-size:13.5px;
  line-height:1.7;
}

.bfc-doctor-name {
  color:#1767be;
  font-weight:800;
}

.bfc-mentor-list {
  flex-direction:column;
  gap:8px;
  margin-top:12px;
  display:flex;
}

.bfc-mentor-card {
  background:#f0f5ff;
  border:1px solid #d4e3ff;
  border-radius:10px;
  align-items:flex-start;
  gap:10px;
  padding:10px 14px;
  display:flex;
}

.bfc-mentor-icon {
  background:#dce9ff;
  border-radius:50%;
  flex-shrink:0;
  justify-content:center;
  align-items:center;
  width:28px;
  height:28px;
  margin-top:1px;
  display:flex;
}

.bfc-mentor-name {
  color:#1767be;
  font-size:13px;
  font-weight:800;
}

.bfc-mentor-desc {
  color:#5a5a7a;
  font-size:12.5px;
  line-height:1.5;
}

.bfc-image-panel {
  flex-direction:column;
  gap:14px;
  display:flex;
  position:sticky;
  top:24px;
}

.bfc-image-inner {
  border-radius:20px;
  width:100%;
  height:520px;
  animation:1s forwards bfc-fade-in;
  position:relative;
  overflow:hidden;
}

.bfc-fade-img {
  object-fit:cover;
  object-position:center;
  width:100%;
  height:100%;
  display:block;
}

.bfc-image-badge {
  -webkit-backdrop-filter:blur(12px);
  background:#ffffff21;
  border:1px solid #ffffff38;
  border-radius:12px;
  align-items:center;
  gap:12px;
  padding:11px 15px;
  animation:.8s .2s both bfc-badge-up;
  display:flex;
  position:absolute;
  bottom:18px;
  left:18px;
  right:18px;
}

.bfc-badge-num {
  color:#1d204b;
  background:#feb122;
  border-radius:50%;
  flex-shrink:0;
  justify-content:center;
  align-items:center;
  width:32px;
  height:32px;
  font-size:11px;
  font-weight:900;
  display:flex;
}

.bfc-badge-label {
  color:#fff;
  font-size:13.5px;
  font-weight:700;
  line-height:1.3;
}

.bfc-dots {
  justify-content:center;
  align-items:center;
  gap:8px;
  display:flex;
}

.bfc-dot {
  cursor:pointer;
  background:#d0d8f0;
  border:none;
  border-radius:50%;
  width:8px;
  height:8px;
  padding:0;
  transition:background .3s,width .3s;
}

.bfc-dot-active {
  background:#1767be;
  border-radius:4px;
  width:28px;
}

.bfc-footer-note {
  opacity:0;
  width:80%;
  margin:4rem auto;
  transition:opacity .65s,transform .65s;
  transform:translateY(28px);
}

.bfc-footer-note.bfc-visible {
  opacity:1;
  transform:translateY(0);
}

.bfc-footer-inner {
  background:#1d204b;
  border-radius:20px;
  grid-template-columns:1fr 1fr;
  align-items:center;
  gap:48px;
  padding:44px 52px;
  display:grid;
  position:relative;
  overflow:hidden;
}

.bfc-footer-inner:before {
  content:"";
  pointer-events:none;
  background:repeating-linear-gradient(-55deg,#ffffff06 0 1px,#0000 1px 36px);
  position:absolute;
  inset:0;
}

.bfc-footer-inner:after {
  content:"";
  pointer-events:none;
  background:radial-gradient(circle,#feb1222e 0%,#0000 70%);
  border-radius:50%;
  width:320px;
  height:320px;
  position:absolute;
  bottom:-120px;
  right:-60px;
}

.bfc-footer-left {
  z-index:1;
  flex-direction:column;
  gap:16px;
  display:flex;
  position:relative;
}

.bfc-footer-accent {
  background:linear-gradient(90deg,#feb122,#1767be);
  border-radius:2px;
  width:40px;
  height:3px;
}

.bfc-footer-title {
  color:#fff;
  margin:0;
  font-size:26px;
  font-weight:900;
  line-height:1.25;
}

.bfc-footer-right {
  z-index:1;
  position:relative;
}

.bfc-footer-intro {
  color:#ffffffb3;
  margin:0 0 14px;
  font-size:15px;
  font-weight:500;
}

.bfc-footer-bullets {
  flex-flow:wrap;
  gap:24px;
  margin:0 0 16px;
  padding:0;
  list-style:none;
  display:flex;
}

.bfc-footer-bullet {
  color:#fff;
  align-items:center;
  gap:12px;
  font-size:15px;
  font-weight:700;
  display:flex;
}

.bfc-bullet-dot {
  background:#feb122;
  border-radius:50%;
  flex-shrink:0;
  width:8px;
  height:8px;
  box-shadow:0 0 6px #feb12299;
}

.bfc-footer-closing {
  color:#e4ab01;
  border-top:1px solid #ffffff1f;
  margin:0;
  padding-top:14px;
  font-size:14px;
  font-style:italic;
}

@keyframes bfc-fade-in{
  0% {
  opacity:0;
  transform:scale(1.04);
}
  to {
  opacity:1;
  transform:scale(1);
}
}

@keyframes bfc-badge-up{
  0% {
  opacity:0;
  transform:translateY(10px);
}
  to {
  opacity:1;
  transform:translateY(0);
}
}

@media (width<=1280px){
  .bootcamp-features-what-you-get {
  width:90%;
}
  .bfc-split-panel {
  grid-template-columns:1fr 480px;
  gap:36px;
}
}

@media (width<=1100px){
  .bfc-split-panel {
  grid-template-columns:1fr 400px;
}
  .bfc-image-inner {
  height:460px;
}
}

@media (width<=960px){
  .bootcamp-features-what-you-get {
  width:94%;
}
  .bootcamp-features-section-heading {
  font-size:30px;
}
  .bfc-split-panel {
  grid-template-columns:1fr;
  gap:32px;
}
  .bfc-image-panel {
  order:-1;
  position:static;
}
  .bfc-image-inner {
  height:320px;
}
  .bfc-footer-inner {
  grid-template-columns:1fr;
  gap:28px;
  padding:32px 28px;
}
}

@media (width<=560px){
  .bootcamp-features-what-you-get {
  box-sizing:border-box;
  width:100%;
  padding:0 16px;
}
  .bootcamp-features-sections {
  padding:48px 0 56px;
}
  .bootcamp-features-section-heading {
  font-size:24px;
}
  .bfc-header {
  margin-bottom:32px;
}
  .bfc-image-inner {
  height:240px;
}
  .bfc-pointer-title {
  font-size:14px;
}
  .bfc-pointer-item {
  gap:12px;
  padding:14px 12px;
}
  .bfc-pointer-body {
  font-size:12.5px;
}
  .bfc-footer-title {
  font-size:20px;
}
  .bfc-footer-inner {
  padding:24px 20px;
}
}
`

export default function Features() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [slideTrigger, setSlideTrigger] = useState(0)
  const headerRef = useRef(null)
  const splitRef = useRef(null)

  useFeaturesReveal(headerRef)
  useFeaturesReveal(splitRef)

  const selectSlide = (index) => {
    if (index !== activeSlide) {
      setSlideTrigger((prev) => prev + 1)
      setActiveSlide(index)
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideTrigger((prev) => prev + 1)
      setActiveSlide((prev) => (prev + 1) % featureSlides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const activeContent = featureSlides[activeSlide]

  return (
    <>
      <style>{featuresStyles}</style>
      <div className="bootcamp-features-container">
      <section className="bootcamp-features-sections">
        <div className="bootcamp-features-what-you-get">
          <div className="bfc-header" ref={headerRef}>
            <div className="bootcamp-features-eyebrow">
              <span className="bootcamp-features-eyebrow-line" />
              <span className="bootcamp-features-eyebrow-text">WHAT&apos;S INSIDE</span>
            </div>
            <h2 className="bootcamp-features-section-heading">
              Why Students Prefer Core<span>BTR</span> Bootcamp
            </h2>
            <p className="bootcamp-features-lead">
              Great preparation is built on both the right learning and the right environment.{' '}
              <b>At coreBTR Bootcamp, structured teaching goes hand in hand with discipline, guidance, and a system designed to keep you consistent.</b>{' '}
              That&apos;s what makes the experience at Vidya Jeevan Experience Centre different—
              <b>it&apos;s not just a venue</b> but{' '}
              <b>a thoughtfully built ecosystem shaped by the journeys of thousands of students.</b>
            </p>
          </div>

          <div className="bfc-split-panel" ref={splitRef}>
            <div className="bfc-pointers">
              {featureSlides.map((slide, index) => {
                const isActive = index === activeSlide
                return (
                  <button
                    key={slide.number}
                    type="button"
                    className={`bfc-pointer-item ${isActive ? 'bfc-pointer-active' : ''}`}
                    onClick={() => selectSlide(index)}
                    aria-label={`View ${slide.title}`}
                  >
                    <div className="bfc-pointer-chip">
                      <span className="bfc-pointer-num">{slide.number}</span>
                    </div>

                    <div className="bfc-pointer-content">
                      <div className="bfc-pointer-title-row">
                        <h3 className="bfc-pointer-title">{slide.title}</h3>
                        <span className={`bfc-pointer-arrow ${isActive ? 'bfc-arrow-active' : ''}`}>
                          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                            <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </div>
                      <p className="bfc-pointer-body">
                        <DoctorHighlighter text={slide.body} />
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="bfc-image-panel">
              <div className="bfc-image-inner" key={slideTrigger}>
                <img src={activeContent.image} alt={activeContent.title} className="bfc-fade-img" />
                <div className="bfc-image-overlay" />
                <div className="bfc-image-badge">
                  <span className="bfc-badge-num">{activeContent.number}</span>
                  <span className="bfc-badge-label">{activeContent.title}</span>
                </div>
              </div>

              <div className="bfc-dots">
                {featureSlides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`bfc-dot ${index === activeSlide ? 'bfc-dot-active' : ''}`}
                    onClick={() => selectSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
