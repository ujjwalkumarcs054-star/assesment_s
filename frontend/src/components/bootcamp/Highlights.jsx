import { highlightImages } from '../../data/content'

const highlightsStyles = `
.bootcamp-highlights-sections {
  color:#1a1a2e;
  background:#f5f6ff;
  padding:4rem 1rem;
  position:relative;
}

.bootcamp-highlights-sections:before {
  content:"";
  opacity:.3;
  pointer-events:none;
  background-image:linear-gradient(#d6d8f5 1px,#0000 1px),linear-gradient(90deg,#d6d8f5 1px,#0000 1px);
  background-size:48px 48px;
  position:absolute;
  inset:0;
}

.bootcamp-highlights {
  z-index:1;
  width:80%;
  margin:0 auto;
  animation:.55s 50ms both bootcamp-fadeUp;
  position:relative;
}

.bootcamp-highlights-image {
  height:500px;
  position:relative;
  overflow:hidden;
}

.bootcamp-highlights-image img {
  object-fit:fill;
  border-radius:10px;
  width:100%;
  height:100%;
  display:block;
}

.bootcamp-highlights-subtitle-top {
  color:#fff;
  letter-spacing:1px;
  text-transform:uppercase;
  z-index:2;
  font-size:32px;
  font-weight:800;
  position:absolute;
  bottom:20px;
  left:20px;
}

.bootcamp-highlights-yellow {
  color:#e4ab01;
}

.bootcamp-highlights-content {
  text-align:center;
  max-width:900px;
  margin:20px auto 0;
  padding:10px;
}

.bootcamp-highlights-title {
  color:#1d204b;
  margin-top:-20px;
  margin-bottom:16px;
  font-size:38px;
  font-weight:700;
}

.bootcamp-highlights-description {
  color:#3f3f3f;
  margin-bottom:20px;
  font-size:16px;
  line-height:1.6;
}

.bootcamp-highlights-points {
  margin:20px 0;
  padding:0;
  list-style:none;
}

.bootcamp-highlights-points li {
  color:#3f3f3f;
  margin-bottom:10px;
  font-size:16px;
  position:relative;
}

.bootcamp-highlights-points li:before {
  content:"✔";
  color:#2563eb;
  margin-right:8px;
}

.bootcamp-highlights-tagline {
  color:#1d204b;
  margin-top:20px;
  font-size:16px;
  font-weight:500;
}

.bootcamp-highlights-tagline span {
  color:#1767be;
  font-weight:700;
}

.bootcamp-highlights-sub-heading-img {
  color:#e4ab01;
  text-align:center;
  z-index:2;
  font-size:28px;
  font-weight:700;
  position:absolute;
  top:10px;
  left:50%;
  transform:translate(-50%);
}

.bootcamp-highlights-sub-heading-img-2 {
  color:#3f3f3f;
  justify-content:center;
  align-items:center;
  margin-top:-1rem;
  font-size:28px;
  display:flex;
}

@keyframes bootcamp-fadeUp{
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
  .bootcamp-highlights {
  width:85%;
}
}

@media (width<=1024px){
  .bootcamp-highlights {
  width:95%;
}
  .bootcamp-highlights-image {
  height:400px;
}
  .bootcamp-highlights-sub-heading-img {
  font-size:18px;
}
  .bootcamp-highlights-subtitle-top {
  font-size:24px;
}
}

@media (width<=868px){
  .bootcamp-content h1,.bootcamp-section-heading,.bootcamp-highlights-title {
  font-size:32px;
}
  .bootcamp-highlights-image {
  height:300px;
}
  .bootcamp-highlights-sub-heading-img {
  font-size:12px;
}
  .bootcamp-highlights-subtitle-top {
  font-size:20px;
}
  .bootcamp-highlight-grid {
  grid-template-columns:1fr;
}
}

@media (width<=568px){
  .bootcamp-highlights {
  width:100%;
}
  .bootcamp-highlights-image {
  height:200px;
}
  .bootcamp-event a {
  text-align:center;
  flex-wrap:wrap;
  justify-content:center;
  display:flex;
}
}
`

export default function Highlights() {
  return (
    <>
      <style>{highlightsStyles}</style>
      <div className="bootcamp-highlights-sections">
      <section className="bootcamp-highlights">
        <div className="bootcamp-highlights-image">
          <img
            src={highlightImages.top}
            alt="coreBTR BootCamp Class 2026 - Top"
          />
          <p className="bootcamp-highlights-subtitle-top">
            Learn The BTR Way : <span className="bootcamp-highlights-yellow">19 Subjects | System-Wise | High-Yield</span>
          </p>
        </div>

        <div className="bootcamp-highlights-content">
          <h2 className="bootcamp-highlights-title">Concepts. Clarity. Confidence.</h2>
          <p className="bootcamp-highlights-description">
            With <strong>Dr. Zainab Vora</strong>, learning is not about memorizing more—it&apos;s about understanding better. Complex topics are simplified with integrated, system-wise learning across all 19 subjects.
          </p>
          <ul className="bootcamp-highlights-points">
            <li>High-yield focus for NEET PG, INI-CET & FMGE</li>
            <li>System-wise structured preparation</li>
            <li>Built for retention, recall & real exam pressure</li>
          </ul>
          <p className="bootcamp-highlights-tagline">
            This is not just teaching. <span>This is the BTR approach.</span>
          </p>
        </div>

        <div className="bootcamp-highlights-image">
          <img
            src={highlightImages.bottom}
            alt="coreBTR BootCamp Class 2026 - Bottom"
          />
          <p className="bootcamp-highlights-subtitle-top">
            <span className="bootcamp-highlights-yellow">Real Exam Environment. Real Preparation.</span>
          </p>
        </div>

        <div className="bootcamp-highlights-content">
          <h2 className="bootcamp-highlights-title">Consistent Testing. Real Progress.</h2>
          <p className="bootcamp-highlights-description">
            <strong>After completing each subject,</strong> you&apos;ll take structured tests to assess your understanding and identify gaps. On non-class days, daily mini tests ensure you stay in the habit of solving MCQs
          </p>
          <p className="bootcamp-highlights-tagline">
            So practice becomes consistent, <span>not occasional.</span>
          </p>
        </div>
      </section>
    </div>
    </>
  )
}
