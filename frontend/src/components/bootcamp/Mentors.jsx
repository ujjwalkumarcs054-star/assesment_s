import { useRef, useState } from 'react'
import { mentors, mentorFooterNote } from '../../data/content'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const mentorsStyles = `
.ms-section {
  color:#1a1a2e;
  background:#f5f6ff;
  width:100%;
  padding:4rem 1rem;
  position:relative;
}

.ms-section:before {
  content:"";
  opacity:.3;
  pointer-events:none;
  background-image:linear-gradient(#d6d8f5 1px,#0000 1px),linear-gradient(90deg,#d6d8f5 1px,#0000 1px);
  background-size:48px 48px;
  position:absolute;
  inset:0;
}

.ms-container {
  z-index:1;
  width:80%;
  margin:0 auto;
  position:relative;
}

.ms-header {
  text-align:left;
  opacity:0;
  margin-bottom:64px;
  transition:opacity .65s,transform .65s;
  transform:translateY(28px);
}

.ms-header.ms-visible {
  opacity:1;
  transform:translateY(0);
}

.ms-eyebrow {
  align-items:left;
  justify-content:left;
  gap:14px;
  margin-bottom:20px;
  display:flex;
}

.ms-eyebrow-line {
  background:#feb122;
  border-radius:2px;
  width:40px;
  height:2px;
}

.ms-eyebrow-text {
  letter-spacing:.26em;
  color:#feb122;
  text-transform:uppercase;
  font-size:12px;
  font-weight:800;
}

.ms-h1 {
  color:#1d204b;
  letter-spacing:-.02em;
  margin:0 0 20px;
  font-size:26px;
  font-weight:900;
  line-height:1.15;
}

.ms-h1-accent {
  color:#1767be;
  display:inline-block;
  position:relative;
}

.ms-h1-accent:after {
  content:"";
  background:linear-gradient(90deg,#feb122,#1767be);
  border-radius:2px;
  width:100%;
  height:3px;
  position:absolute;
  bottom:-4px;
  left:0;
}

.ms-subhead {
  align-items:left;
  color:#4a4a6a;
  justify-content:left;
  margin:0 auto;
  font-size:15px;
  line-height:1.65;
  display:flex;
}

.ms-doc {
  color:#1767be;
  font-weight:800;
}

.ms-grid {
  opacity:0;
  grid-template-columns:repeat(3,1fr);
  gap:28px;
  transition:opacity .7s .1s,transform .7s .1s;
  display:grid;
  transform:translateY(32px);
}

.ms-grid.ms-visible {
  opacity:1;
  transform:translateY(0);
}

.ms-card {
  cursor:pointer;
  animation:ms-card-in .6s ease var(--delay,0s) both;
  background:#fff;
  border:2px solid #0000;
  border-radius:20px;
  transition:transform .32s,box-shadow .32s;
  overflow:hidden;
  box-shadow:0 4px 24px #1d204b12;
}

.ms-card:hover,.ms-card--active {
  border-color:var(--accent);
  transform:translateY(-6px);
  box-shadow:0 16px 48px #1d204b24;
}

.ms-img-wrap {
  width:100%;
  height:500px;
  position:relative;
  overflow:hidden;
}

.ms-img {
  object-fit:cover;
  object-position:top center;
  width:100%;
  height:100%;
  transition:transform .5s;
  display:block;
}

.ms-card:hover .ms-img,.ms-card--active .ms-img {
  transform:scale(1.05);
}

.ms-img-overlay {
  pointer-events:none;
  background:linear-gradient(#0000 40%,#1d204b8c 100%);
  position:absolute;
  inset:0;
}

.ms-tag {
  background:var(--accent-light);
  color:var(--accent);
  letter-spacing:.1em;
  text-transform:uppercase;
  border:1px solid var(--accent);
  border-radius:100px;
  padding:5px 12px;
  font-size:11px;
  font-weight:800;
  position:absolute;
  top:14px;
  left:14px;
}

.ms-card-body {
  padding:22px 24px 28px;
}

.ms-card-bar {
  background:var(--accent);
  border-radius:2px;
  width:32px;
  height:3px;
  margin-bottom:14px;
  transition:width .3s;
}

.ms-card:hover .ms-card-bar,.ms-card--active .ms-card-bar {
  width:56px;
}

.ms-card-name {
  color:#1d204b;
  margin:0 0 4px;
  font-size:19px;
  font-weight:900;
  line-height:1.25;
}

.ms-card-role {
  color:var(--accent);
  text-transform:uppercase;
  letter-spacing:.08em;
  margin:0 0 12px;
  font-size:12.5px;
  font-weight:700;
}

.ms-card-desc {
  color:#5a5a7a;
  margin:0;
  font-size:14px;
  line-height:1.7;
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

@keyframes ms-card-in{
  0% {
  opacity:0;
  transform:translateY(24px);
}
  to {
  opacity:1;
  transform:translateY(0);
}
}

@media (width<=1440px){
  .ms-container,.bfc-footer-note {
  width:85%;
}
}

@media (width<=1024px){
  .ms-container,.bfc-footer-note {
  width:95%;
}
  .ms-img-wrap {
  height:360px;
}
}

@media (width<=868px){
  .ms-grid {
  grid-template-columns:repeat(2,1fr);
  gap:20px;
}
  .ms-card:last-child {
  grid-column:1/-1;
  justify-self:center;
  width:100%;
  max-width:420px;
}
}

@media (width<=568px){
  .ms-container,.bfc-footer-note {
  width:95%;
}
  .ms-header {
  margin-bottom:40px;
}
  .ms-grid {
  grid-template-columns:1fr;
  gap:18px;
}
  .ms-card:last-child {
  grid-column:unset;
  max-width:unset;
  justify-self:unset;
}
  .ms-img-wrap {
  height:460px;
}
  .ms-card-name {
  font-size:17px;
}
  .ms-subhead {
  font-size:15px;
}
  .ms-note {
  flex-direction:column;
  gap:10px;
  padding:18px;
}
}
`

export default function Mentors() {
  const [activeCard, setActiveCard] = useState(0)
  const headRef = useRef(null)
  const gridRef = useRef(null)
  const footerNoteRef = useRef(null)

  useScrollReveal(headRef, 'ms-visible')
  useScrollReveal(gridRef, 'ms-visible', 0.06)
  useScrollReveal(footerNoteRef, 'bfc-visible')

  return (
    <>
      <style>{mentorsStyles}</style>
      <>
      <section className="ms-section">
        <div className="ms-container">
          <div className="ms-header" ref={headRef}>
            <div className="ms-eyebrow">
              <span className="ms-eyebrow-line" />
              <span className="ms-eyebrow-text">MEET YOUR MENTORS</span>
              <span className="ms-eyebrow-line" />
            </div>
            <h1 className="ms-h1">
              Mentorship That Keeps<br />You <span className="ms-h1-accent">Steady</span>
            </h1>
            <p className="ms-subhead">
              Guided by Dr. Zainab Vora along with Dr. Ravi Sharma & Dr. Apurv Mehra, you stay consistent, focused, and steady through every phase.
            </p>
          </div>

          <div className="ms-grid" ref={gridRef}>
            {mentors.map((mentor, index) => (
              <div
                key={mentor.id}
                className={`ms-card ${activeCard === index ? 'ms-card--active' : ''}`}
                style={{
                  '--accent': mentor.color,
                  '--accent-light': mentor.light,
                  '--delay': `${index * 0.12}s`,
                }}
                onMouseEnter={() => setActiveCard(index)}
                onClick={() => setActiveCard(index)}
              >
                <div className="ms-img-wrap">
                  <img src={mentor.image} alt={mentor.name} className="ms-img" />
                </div>
                <div className="ms-card-body">
                  <div className="ms-card-bar" />
                  <h3 className="ms-card-name">{mentor.name}</h3>
                  <p className="ms-card-desc">{mentor.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bfc-footer-note" ref={footerNoteRef}>
        <div className="bfc-footer-inner">
          <div className="bfc-footer-left">
            <div className="bfc-footer-accent" />
            <h3 className="bfc-footer-title">{mentorFooterNote.title}</h3>
          </div>
          <div className="bfc-footer-right">
            <p className="bfc-footer-intro">{mentorFooterNote.intro}</p>
            <ul className="bfc-footer-bullets">
              {mentorFooterNote.bullets.map((bullet) => (
                <li key={bullet} className="bfc-footer-bullet">
                  <span className="bfc-bullet-dot" />
                  {bullet}
                </li>
              ))}
            </ul>
            <p className="bfc-footer-closing">{mentorFooterNote.closing}</p>
          </div>
        </div>
      </div>
    </>
    </>
  )
}
