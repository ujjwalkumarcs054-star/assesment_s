const callToActionStyles = `
.bootcamp-cta-container {
  width:100%;
  padding:4rem 1rem;
}

.bootcamp-cta-info {
  z-index:1;
  text-align:center;
  background:linear-gradient(135deg,#1d204b 0%,#1767be 50%,#feb122 100%);
  border-radius:12px;
  width:80%;
  margin:0 auto;
  padding:40px 44px;
  position:relative;
  overflow:hidden;
  box-shadow:0 24px 64px #1b126452;
}

.bootcamp-cta-info:before {
  content:"";
  pointer-events:none;
  border:1.5px solid #ffffff1a;
  border-radius:50%;
  width:220px;
  height:220px;
  position:absolute;
  top:-60px;
  right:-60px;
}

.bootcamp-cta-info:after {
  content:"";
  pointer-events:none;
  border:1px solid #ffffff0f;
  border-radius:50%;
  width:260px;
  height:260px;
  position:absolute;
  bottom:-80px;
  left:-50px;
}

.bootcamp-cta-info-label {
  letter-spacing:.22em;
  text-transform:uppercase;
  color:#feb122;
  justify-content:center;
  align-items:center;
  gap:12px;
  margin-bottom:22px;
  font-size:18px;
  font-weight:700;
  display:flex;
}

.bootcamp-cta-info-label:before,.bootcamp-cta-info-label:after {
  content:"";
  background:#feb122;
  flex:1;
  height:1px;
}

.bootcamp-cta-info-exams {
  z-index:1;
  flex-wrap:wrap;
  justify-content:center;
  gap:12px;
  margin-bottom:24px;
  display:flex;
  position:relative;
}

.bootcamp-cta-info-exam-tag {
  letter-spacing:.1em;
  text-transform:uppercase;
  color:#1d204b;
  background:#fff;
  border-radius:20px;
  padding:5px 14px;
  font-size:12px;
  font-weight:700;
}

.bootcamp-cta-info-CTA {
  color:#fff;
  z-index:1;
  margin-bottom:2rem;
  font-size:20px;
  line-height:1.5;
  position:relative;
}

.bootcamp-cta-info a {
  color:#1767be;
  background-color:#fff;
  border-radius:10px;
  padding:8px 16px;
  font-size:16px;
  font-weight:600;
  text-decoration:none;
}

@media (width<=1440px){
  .bootcamp-cta-info {
  width:85%;
}
}

@media (width<=1024px){
  .bootcamp-cta-info {
  width:95%;
}
}

@media (width<=568px){
  .bootcamp-cta-info {
  width:100%;
}
}
`

export default function JoinBootcampSection() {
  return (
    <>
      <style>{callToActionStyles}</style>
      <div className="bootcamp-cta-container">
      <section className="bootcamp-cta-info">
        <div className="bootcamp-cta-info-label">Join the Bootcamp</div>
        <p className="bootcamp-cta-info-CTA">
          If you&apos;re ready to stop feeling lost and start seeing progress - this is where it begins.
        </p>
        <p className="bootcamp-cta-info-CTA">
          Start Your Transformation with CoreBTR Bootcamp
        </p>
        <a href="#" className="bootcamp-cta-btn">Join the Bootcamp</a>
      </section>
    </div>
    </>
  )
}
