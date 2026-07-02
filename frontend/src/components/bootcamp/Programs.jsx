const programsStyles = `
.corebtr-programs-container {
  color:#1a1a2e;
  background:#f5f6ff;
  padding:4rem 1rem;
  position:relative;
}

.corebtr-programs-container:before {
  content:"";
  opacity:.3;
  pointer-events:none;
  background-image:linear-gradient(#d6d8f5 1px,#0000 1px),linear-gradient(90deg,#d6d8f5 1px,#0000 1px);
  background-size:48px 48px;
  position:absolute;
  inset:0;
}

.corebtr-programs-header {
  text-align:center;
  z-index:1;
  position:relative;
}

.corebtr-programs-header h2 {
  color:#1d204b;
  margin-bottom:10px;
  font-size:38px;
  font-weight:700;
}

.corebtr-programs-header span {
  color:#1767be;
  font-weight:700;
}

.corebtr-programs-header h3 {
  color:#3f3f3f;
  font-size:24px;
  font-weight:600;
}

.corebtr-programs-lead {
  color:#3f3f3f;
  font-size:16px;
  line-height:1.78;
}

.corebtr-programs-grid {
  grid-template-columns:1fr 1fr;
  gap:30px;
  width:80%;
  margin:2rem auto;
  display:grid;
}

.corebtr-programs-card {
  z-index:1;
  background:#fff;
  border:2px solid #e0e0e0;
  border-radius:16px;
  padding:40px 30px;
  transition:transform .3s,box-shadow .3s;
  position:relative;
  box-shadow:0 10px 30px #0000001a;
}

.corebtr-programs-card:hover {
  transform:translateY(-5px);
  box-shadow:0 15px 40px #00000026;
}

.corebtr-programs-card.program1 {
  border-color:#feb122;
}

.corebtr-programs-card.program2 {
  border-color:#1767be;
}

.corebtr-programs-title {
  color:#1d204b;
  border-bottom:3px solid;
  margin-bottom:20px;
  padding-bottom:15px;
  font-size:1.5rem;
  font-weight:600;
}

.program1 .corebtr-programs-title {
  color:#feb122;
  border-color:#feb122;
}

.program2 .corebtr-programs-title {
  color:#1565c0;
  border-color:#1767be;
}

.corebtr-programs-subtitle {
  color:#555;
  margin-bottom:25px;
  font-size:.95rem;
  font-style:italic;
  line-height:1.5;
}

.corebtr-programs-list {
  margin:0 0 30px;
  padding:0;
  list-style:none;
}

.corebtr-programs-list li {
  color:#333;
  border-bottom:1px solid #f0f0f0;
  padding:12px 0 12px 35px;
  font-size:.95rem;
  line-height:1.6;
  position:relative;
}

.corebtr-programs-list li:last-child {
  border-bottom:none;
}

.corebtr-programs-list li:before {
  content:"✓";
  color:#fff;
  background-color:#5b5b5b;
  border-radius:50%;
  justify-content:center;
  align-items:center;
  width:24px;
  height:24px;
  font-size:.8rem;
  font-weight:700;
  display:flex;
  position:absolute;
  top:12px;
  left:0;
}

.corebtr-programs-fees {
  text-align:center;
  background:#f8f9fa;
  border-radius:10px;
  margin-bottom:20px;
  padding:10px;
}

.corebtr-programs-fees-label {
  color:#3f3f3f;
  margin-bottom:8px;
  font-size:1.1rem;
  font-weight:500;
}

.corebtr-programs-fees-amount {
  color:#1d204b;
  font-size:1.25rem;
  font-weight:700;
}

.program1 .corebtr-programs-fees-amount {
  color:#feb122;
}

.program2 .corebtr-programs-fees-amount {
  color:#1767be;
}

.corebtr-programs-enroll-btn {
  text-align:center;
  cursor:pointer;
  text-transform:uppercase;
  letter-spacing:.5px;
  color:#fff;
  border:none;
  border-radius:8px;
  width:100%;
  padding:15px 30px;
  font-size:16px;
  font-weight:600;
  text-decoration:none;
  transition:all .3s;
  display:block;
}

.corebtr-programs-enroll-btn:hover {
  box-shadow:0 5px 15px #b4b4b4;
}

.program1 .corebtr-programs-enroll-btn {
  background-color:#feb122;
}

.program2 .corebtr-programs-enroll-btn {
  background-color:#1767be;
}

.corebtr-programs-registration-box {
  text-align:center;
  -webkit-backdrop-filter:blur(10px);
  backdrop-filter:blur(10px);
  background:#1767be;
  border-radius:10px;
  width:80%;
  margin:0 auto;
  padding:24px 12px;
}

.corebtr-programs-registration-box h3 {
  color:#fff;
  margin-bottom:16px;
  font-size:28px;
}

.corebtr-programs-registration-time {
  color:gold;
  margin-bottom:20px;
  font-size:20px;
  font-weight:600;
}

.corebtr-programs-registration-imp {
  border-bottom:2px solid red;
  width:80%;
  margin:2rem auto;
  padding:1rem;
}

.corebtr-programs-registration-imp h3 {
  color:red;
  margin-bottom:12px;
}

.corebtr-programs-registration-imp li {
  margin-bottom:8px;
  margin-left:32px;
}

.corebtr-programs-schedule {
  text-align:center;
  margin-bottom:2rem;
  padding:1rem;
}

.corebtr-programs-schedule h2 {
  color:#1d204b;
  margin-bottom:20px;
  font-size:38px;
  font-weight:700;
}

.corebtr-programs-schedule span {
  color:#1767be;
  font-weight:700;
}

.corebtr-programs-schedule-btn {
  text-align:center;
  color:#fff;
  background-color:#1767be;
  border-radius:10px;
  margin:0 auto;
  padding:12px 24px;
  font-size:16px;
  font-weight:600;
  text-decoration:none;
  display:inline-block;
}

@media (width<=1440px){
  .corebtr-programs-grid,.corebtr-programs-registration-box,.corebtr-programs-registration-imp {
  width:85%;
}
}

@media (width<=1024px){
  .corebtr-programs-grid,.corebtr-programs-registration-box,.corebtr-programs-registration-imp {
  width:95%;
}
}

@media (width<=868px){
  .corebtr-programs-header h2,.corebtr-programs-schedule h2 {
  font-size:32px;
}
  .corebtr-programs-grid {
  grid-template-columns:1fr;
}
  .corebtr-programs-registration-box h3 {
  font-size:24px;
}
}

@media (width<=568px){
  .corebtr-programs-grid,.corebtr-programs-registration-box,.corebtr-programs-registration-imp {
  width:100%;
}
}
`

export default function Programs() {
  return (
    <>
      <style>{programsStyles}</style>
      <>
      <div className="corebtr-programs-container">
        <div className="corebtr-programs-header">
          <h2>Core<span>BTR</span> NEET PG T&D Bootcamp at Vidya Jeevan</h2>
          <h3>Starts From 28th May till 30th Aug 2026</h3>
          <h3>3 Months offline Test & Discussion Program</h3>
          <p className="corebtr-programs-lead">
            An intensive, high-impact offline program for serious <b>NEET PG Aspirants.</b>
            <br /> Designed for focused learning, disciplined preparation, and a completely distraction-free environment.
          </p>
        </div>

        <div className="corebtr-programs-grid">
          <div className="corebtr-programs-card program1">
            <h3 className="corebtr-programs-title">Program 1</h3>
            <p className="corebtr-programs-subtitle">Live Classes + Personal Cubicle with Desktop for CBT / self study</p>
            <ul className="corebtr-programs-list">
              <li>Subject wise computer based test followed by live discussion</li>
              <li>Grand Tests (every 15 days) followed by live discussion</li>
              <li>Weekly doubt solving sessions</li>
              <li>Daily Mini Tests on CBT Desktop</li>
              <li>Personal Desktop access for self study</li>
            </ul>
            <div className="corebtr-programs-fees">
              <div className="corebtr-programs-fees-label">
                Fees: <span className="corebtr-programs-fees-amount">Rs 37,000</span>
              </div>
            </div>
            <a href="#" className="corebtr-programs-enroll-btn">Registration Closed</a>
          </div>

          <div className="corebtr-programs-card program2">
            <h3 className="corebtr-programs-title">Program 2</h3>
            <p className="corebtr-programs-subtitle">Relay Classes + Personal Cubicle for self study (No desktop)</p>
            <ul className="corebtr-programs-list">
              <li>Subject wise computer based test on Desktop followed by discussion through relay</li>
              <li>GT (every 15 days) followed by discussion through relay</li>
              <li>Weekly doubt solving sessions through relay</li>
              <li>Daily Mini Tests on own device</li>
              <li>Personal cubicle space for self study <b>(No desktop)</b></li>
            </ul>
            <div className="corebtr-programs-fees">
              <div className="corebtr-programs-fees-label">
                Fees: <span className="corebtr-programs-fees-amount">Rs 32,000</span>
              </div>
            </div>
            <a href="#" className="corebtr-programs-enroll-btn">Registration Closed</a>
          </div>
        </div>

        <div className="corebtr-programs-registration-box">
          <h3>Registrations will be on First come-first serve basis</h3>
          <div className="corebtr-programs-registration-time">
            Registration may close anytime without prior notice <br />
            No refund / No transfer after registration
          </div>
        </div>
      </div>

      <div className="corebtr-programs-registration-imp">
        <h3>Important Notice</h3>
        <ul>
          <li>Seats cannot be cancelled or transferred to anyone, including friends.</li>
          <li>Seats cannot be shifted to any online plans.</li>
          <li>Registrations made using someone else&apos;s account will not be accepted.</li>
          <li>Registration will be accepted only your own account and name</li>
        </ul>
      </div>

      <div className="corebtr-programs-schedule">
        <h2>Core<span>BTR</span> NEET PG T&D Bootcamp Schedule</h2>
        <a href="#" className="corebtr-programs-schedule-btn">Check Schedule</a>
      </div>
    </>
    </>
  )
}
