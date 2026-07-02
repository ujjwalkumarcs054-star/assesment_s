import { useEffect, useState } from 'react'
import { heroImageSrc } from '../../data/content'

const heroStyles = `
.bch {
  color:#fff;
  background:#000;
  width:100%;
  height:100svh;
  min-height:520px;
  max-height:1000px;
  position:relative;
  overflow:hidden;
}

.bch__base {
  z-index:0;
  background:#000;
  position:absolute;
  inset:0;
}

.bch__img-wrap {
  z-index:2;
  will-change:transform;
  width:48%;
  height:100%;
  transition:transform 1.2s cubic-bezier(.22,1,.36,1);
  position:absolute;
  bottom:0;
  left:50%;
}

.bch--intro .bch__img-wrap,.bch--hold .bch__img-wrap {
  transform:translate(-50%)translateY(52%);
}

.bch--expand .bch__img-wrap {
  transform:translate(-50%)translateY(0%);
}

.bch__img {
  object-fit:contain;
  object-position:bottom center;
  width:100%;
  height:100%;
  display:block;
}

.bch__img-fade {
  pointer-events:none;
  z-index:3;
  position:absolute;
}

.bch__img-fade--top {
  background:linear-gradient(#000 0%,#0000 100%);
  height:35%;
  inset:0 0 auto;
}

.bch__img-fade--left {
  background:linear-gradient(90deg,#000 0%,#0000 100%);
  width:35%;
  inset:0 auto 0 0;
}

.bch__img-fade--right {
  background:linear-gradient(270deg,#000 0%,#0000 100%);
  width:35%;
  inset:0 0 0 auto;
}

.bch__img-fade--bottom {
  background:linear-gradient(#0000 0%,#000 100%);
  height:22%;
  inset:auto 0 0;
}

.bch__intro-name {
  z-index:5;
  text-align:center;
  will-change:opacity, transform;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  gap:8px;
  transition:opacity .6s,transform .6s cubic-bezier(.22,1,.36,1);
  display:flex;
  position:absolute;
  inset:0;
}

.bch--intro .bch__intro-name {
  opacity:0;
  transform:translateY(18px);
}

.bch--hold .bch__intro-name {
  opacity:1;
  transform:translateY(0);
}

.bch--expand .bch__intro-name {
  opacity:0;
  pointer-events:none;
  transform:translateY(-20px);
}

.bch__intro-sub {
  letter-spacing:.32em;
  font-size:18px;
  font-weight:600;
  display:block;
}

.bch__intro-doc {
  letter-spacing:.04em;
  color:#fff;
  font-size:clamp(52px,13vw,108px);
  line-height:.9;
  display:block;
}

.bch__right {
  z-index:6;
  opacity:0;
  pointer-events:none;
  will-change:opacity, translate;
  flex-direction:column;
  gap:4px;
  transition:opacity .72s .12s,translate .8s cubic-bezier(.22,1,.36,1) .12s;
  display:flex;
  position:absolute;
  top:50%;
  right:52px;
  transform:translateY(-50%)translate(-30px);
}

.bch--expand .bch__right {
  opacity:1;
  pointer-events:auto;
  translate:0;
}

.bch__r-by {
  letter-spacing:.12em;
  color:#ffffff73;
  font-size:25px;
  font-style:italic;
  font-weight:300;
}

.bch__r-name {
  letter-spacing:.06em;
  color:#fff;
  font-size:clamp(32px,3.8vw,48px);
  font-weight:500;
  line-height:1;
}

.bch__r-place {
  letter-spacing:.15em;
  text-transform:uppercase;
  color:#ffffff6b;
  margin-bottom:8px;
  font-size:20px;
  font-weight:400;
  line-height:1.7;
}

.bch__r-cta {
  letter-spacing:.22em;
  text-transform:uppercase;
  color:#fff;
  border:1px solid #ffffffa6;
  border-radius:2px;
  align-self:flex-start;
  margin-top:30px;
  padding:5px 12px;
  font-size:20px;
  font-weight:700;
  display:inline-block;
}

.bch__r-cta2 {
  letter-spacing:.22em;
  text-transform:uppercase;
  color:#fff;
  border:1px solid #ffffffa6;
  border-radius:2px;
  align-self:flex-start;
  margin-top:600px;
  padding:5px 12px;
  font-size:20px;
  font-weight:700;
  display:inline-block;
}

.bch__left-title {
  z-index:6;
  text-align:right;
  opacity:0;
  will-change:opacity, translate;
  font-weight:600;
  transition:opacity .72s 80ms,translate .8s cubic-bezier(.22,1,.36,1) 80ms;
  position:absolute;
  top:50%;
  left:32px;
  transform:translateY(-52%)translate(30px);
}

.bch--expand .bch__left-title {
  opacity:1;
  translate:0;
}

.bch__left-title-text {
  letter-spacing:.03em;
  color:#fff;
  text-align:right;
  font-size:clamp(40px,7vw,80px);
  line-height:.88;
  display:block;
}

.bch__scroll {
  z-index:6;
  opacity:0;
  transition:opacity .5s .6s;
  position:absolute;
  bottom:10px;
  left:50%;
  translate:-50%;
}

.bch--expand .bch__scroll {
  opacity:1;
}

.bch__scroll span {
  background:#fff3;
  width:1px;
  height:28px;
  margin:0 auto;
  animation:1.8s ease-in-out infinite bch-pulse;
  display:block;
}

.bch__mob-top,.bch__mob-bottom {
  display:none;
}

@keyframes bch-pulse{
  0%,to {
  opacity:.2;
  transform:scaleY(1);
}
  50% {
  opacity:.55;
  transform:scaleY(1.8);
}
}

@media (width<=500px){
  .bch--intro .bch__img-wrap,.bch--hold .bch__img-wrap {
  width:90%;
  transform:translate(-50%)translateY(55%);
}
  .bch--expand .bch__img-wrap {
  width:80%;
  transform:translate(-50%)translateY(0);
}
  .bch__title {
  right:20px;
}
  .bch__title-text {
  font-size:clamp(32px,12vw,48px);
}
  .bch__left {
  top:28%;
  transform:none;
}
}

@media (width>=1024px){
  .bch {
  max-height:860px;
}
  .bch__left {
  left:52px;
}
  .bch__l-by {
  font-size:13px;
}
  .bch__l-place {
  font-size:11px;
}
  .bch__l-cta {
  font-size:10.5px;
}
  .bch__title {
  right:52px;
}
}

@media (width>=1440px){
  .bch__left {
  left:72px;
}
  .bch__title {
  right:72px;
}
}

@media (width<=1000px){
  .bch__right,.bch__left-title,.bch__scroll {
  display:none!important;
}
  .bch__img-wrap {
  left:50%;
  width:100%!important;
}
  .bch--intro .bch__img-wrap,.bch--hold .bch__img-wrap {
  transform:translate(-50%)translateY(48%)!important;
}
  .bch--expand .bch__img-wrap {
  transform:translate(-50%)translateY(0)!important;
}
  .bch__img {
  object-fit:cover!important;
  object-position:top center!important;
}
  .bch__img-fade--top {
  background:linear-gradient(#000 0%,#0000008c 60%,#0000 100%)!important;
  height:50%!important;
}
  .bch__img-fade--bottom {
  background:linear-gradient(#0000 0%,#000000a6 45%,#000 100%)!important;
  height:48%!important;
}
  .bch__img-fade--left,.bch__img-fade--right {
  display:none!important;
}
  .bch__intro-name {
  justify-content:flex-start!important;
  padding-top:18%!important;
}
  .bch__intro-doc {
  font-size:clamp(40px,13vw,68px)!important;
}
  .bch__mob-top {
  text-align:center;
  z-index:7;
  opacity:0;
  flex-direction:column;
  align-items:center;
  gap:2px;
  transition:opacity .65s .1s,translate .65s cubic-bezier(.22,1,.36,1) .1s;
  position:absolute;
  top:6%;
  left:0;
  right:0;
  translate:0 -12px;
  display:flex!important;
}
  .bch--expand .bch__mob-top {
  opacity:1;
  translate:0;
}
  .bch__mob-top-text {
  letter-spacing:.32em;
  font-size:18px;
  font-weight:700;
  line-height:1.4;
  display:block;
}
  .bch__mob-bottom {
  z-index:7;
  opacity:0;
  flex-direction:column;
  align-items:flex-start;
  gap:5px;
  padding:0 22px;
  transition:opacity .7s .18s,translate .7s cubic-bezier(.22,1,.36,1) .18s;
  position:absolute;
  bottom:20%;
  left:0;
  right:0;
  translate:0 16px;
  display:flex!important;
}
  .bch--expand .bch__mob-bottom {
  opacity:1;
  translate:0;
}
  .bch__mob-bottom-name {
  letter-spacing:.02em;
  color:#fff;
  font-size:clamp(34px,11vw,56px);
  font-weight:600;
  line-height:.95;
  display:block;
}
  .bch__mob-bottom-sub {
  letter-spacing:.18em;
  text-transform:uppercase;
  margin-bottom:6px;
  font-size:12px;
  font-weight:400;
  display:block;
}
  .bch__mob-cta {
  letter-spacing:.22em;
  text-transform:uppercase;
  color:#fff;
  border:1px solid #fff9;
  border-radius:2px;
  padding:5px 12px;
  font-size:9px;
  font-weight:700;
  display:inline-block;
}
}
`

export default function Hero() {
  const [animState, setAnimState] = useState('intro')

  useEffect(() => {
    const holdTimer = setTimeout(() => setAnimState('hold'), 320)
    const expandTimer = setTimeout(() => setAnimState('expand'), 2600)

    return () => {
      clearTimeout(holdTimer)
      clearTimeout(expandTimer)
    }
  }, [])

  return (
    <>
      <style>{heroStyles}</style>
      <section className={`bch bch--${animState}`} aria-label="Bootcamp Hero">
      <div className="bch__base" />

      <div className="bch__img-wrap">
        <img src={heroImageSrc} alt="Dr. Zainab Vora" className="bch__img" />
        <div className="bch__img-fade bch__img-fade--top" />
        <div className="bch__img-fade bch__img-fade--left" />
        <div className="bch__img-fade bch__img-fade--right" />
        <div className="bch__img-fade bch__img-fade--bottom" />
      </div>

      <div className="bch__intro-name">
        <span className="bch__intro-sub">CoreBTR BOOTCAMP</span>
        <span className="bch__intro-doc">Dr. Zainab Vora</span>
      </div>

      <div className="bch__right">
        <span className="bch__r-by">by</span>
        <span className="bch__r-name">Dr. Zainab Vora</span>
        <span className="bch__r-cta">
          When concepts click <br /> everything changes
        </span>
      </div>

      <div className="bch__right">
        <span className="bch__r-cta2">
          REGISTRATION CLOSED FOR <br /> NEET PG BOOTCAMP
        </span>
      </div>

      <div className="bch__left-title">
        <span className="bch__left-title-text">
          CoreBTR<br />BOOTCAMP
        </span>
        <span className="bch__r-place">at Vidya Jeevan, Greater Noida</span>
      </div>

      <p className="bch__tagline">Crack the exam. Own the rank.</p>

      <div className="bch__scroll">
        <span />
      </div>

      <div className="bch__mob-top">
        <span className="bch__mob-top-text">CoreBTR</span>
        <span className="bch__mob-top-text">BOOTCAMP</span>
      </div>

      <div className="bch__mob-bottom">
        <span className="bch__mob-bottom-name">Dr. Zainab Vora</span>
        <span className="bch__mob-bottom-sub">at Vidya Jeevan, Greater Noida</span>
        <span className="bch__mob-bottom-cta">When concepts click, everything changes</span>
        <span className="bch__mob-cta">REGISTRATION CLOSED FOR NEET PG BOOTCAMP</span>
      </div>
    </section>
    </>
  )
}
