
const introStyles = `
.bootcamp-container {
  width:100%;
}

.bootcamp-content {
  text-align:center;
  width:80%;
  margin:0 auto;
  padding:4rem 1rem;
}

.bootcamp-content h1 {
  color:#1d204b;
  margin-bottom:10px;
  font-size:38px;
}

.bootcamp-content span {
  color:#1767be;
}

.bootcamp-content h3 {
  color:#3f3f3f;
  margin-bottom:1rem;
  font-size:22px;
}

.bootcamp-content p {
  color:#3f3f3f;
  font-size:18px;
  line-height:1.75;
}

@media (width<=1440px){
  .bootcamp-content {
  width:85%;
}
}

@media (width<=1024px){
  .bootcamp-content {
  width:95%;
}
}

@media (width<=868px){
  .bootcamp-content h1 {
  font-size:32px;
}
}

@media (width<=568px){
  .bootcamp-content {
  width:100%;
}
}
`

export default function Intro() {
  return (
    <>
      <style>{introStyles}</style>
      <div className="bootcamp-container">
      <div className="bootcamp-content">
        <h1>Core<span>BTR</span> Bootcamp</h1>
        <h3>Learn with Dr. Zainab Vora. Transform with the System.</h3>
        <p>
          This is where concepts finally make sense. Where revision becomes structured and where your preparation starts moving in the right direction. <b>At coreBTR Bootcamp, </b> you&apos;re not just attending classes, you&apos;re learning directly under<b> Dr. Zainab Vora</b>, with a system designed to help you <b>stay consistent, focused, and exam-ready.</b> You don&apos;t just study more, you study better. <b>Start Learning Smarter.</b>
        </p>
      </div>
    </div>
    </>
  )
}
