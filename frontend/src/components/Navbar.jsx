import { useState } from 'react'
import { ChevronDownIcon, HamburgerIcon } from './Icons'
import { logoImage } from '../data/content'

const navbarStyles = `
.navbar-container {
  justify-content:space-between;
  align-items:center;
  width:100%;
  padding:20px 0;
  display:flex;
  position:relative;
  box-shadow:0 10px 40px #00000026;
}

.navbar-logo {
  width:20%;
}

.navbar-logo img {
  width:200px;
}

.web-nav {
  justify-content:end;
  align-items:center;
  width:80%;
  padding-right:1.5rem;
  display:flex;
}

.navbar-container a {
  color:#1d204b;
  padding:8px 12px;
  font-size:16px;
  font-weight:500;
  text-decoration:none;
  transition:background-color .3s,color .3s;
}

.navbar-container a:hover {
  color:#1767be;
}

.dropdown-container {
  position:relative;
}

.dropdown-trigger {
  color:#1d204b;
  cursor:pointer;
  background:0 0;
  border:none;
  align-items:center;
  gap:.3rem;
  padding:.5rem;
  font-family:inherit;
  font-size:16px;
  font-weight:500;
  text-decoration:none;
  transition:color .3s;
  display:flex;
}

.dropdown-trigger:hover {
  color:#1767be;
}

.dropdown-text {
  pointer-events:none;
}

.arrow-icon {
  cursor:pointer;
  padding:.25rem;
  font-size:24px;
  transition:transform .3s;
}

.arrow-icon.rotate {
  transform:rotate(180deg);
}

.dropdown-menu.level-1 {
  z-index:9;
  background:0 0;
  flex-direction:column;
  gap:0;
  width:max-content;
  min-width:150px;
  margin-top:0;
  padding-top:.5rem;
  display:flex;
  position:absolute;
  top:100%;
  left:0;
  box-shadow:0 4px 10px #0003;
}

.dropdown-menu.level-1:before {
  content:"";
  background:0 0;
  height:.5rem;
  position:absolute;
  top:0;
  left:0;
  right:0;
}

.dropdown-menu.level-1>.dropdown-link {
  background:#fff;
  font-size:15px;
}

.dropdown-menu.level-1>.dropdown-link:last-child {
  margin-bottom:0;
}

.dropdown-link {
  color:#000;
  background-color:#0000;
  padding:1rem;
  font-size:16px;
  font-weight:400;
  text-decoration:none;
  display:block;
}

.dropdown-link:hover {
  color:#1767be;
  background-color:#0000;
}

.hamburger {
  display:none;
}

.login-signup-cta {
  background-color:#1767be;
  border-radius:10px;
  color:#fff!important;
}

@media (width<=1440px){
  .navbar-container a {
  padding:8px;
  font-size:15px;
}
}

@media (width<=1300px){
  .web-nav {
  display:none;
}
  .hamburger {
  padding-right:2rem;
  display:inline-block;
}
  .hamburger-btn {
  cursor:pointer;
  color:#1d204b;
  background-color:#fff;
  border:none;
  font-size:2rem;
}
  .mobile-nav {
  z-index:10;
  background-color:#fff;
  width:100%;
  padding:1rem 0;
  position:absolute;
  top:6rem;
  left:0;
  box-shadow:0 14px 28px #00000040;
}
  .navbar-container a {
  display:flex;
}
  .dropdown-trigger {
  width:100%;
}
  .dropdown-menu.level-1 {
  box-shadow:none;
  border-radius:0;
  width:auto;
  margin-top:0;
  padding:0 1rem;
  animation:none;
  position:static;
}
  .dropdown-menu.level-1>.dropdown-link {
  box-shadow:none;
}
  .dropdown-link {
  padding:.75rem .5rem;
}
  .arrow-icon {
  padding:.5rem;
  font-size:32px;
}
  .login-signup-cta {
  width:120px;
  margin-left:10px;
}
}

@media (width<=868px){
  .navbar-logo img {
  width:140px;
}
  .mobile-nav {
  top:4.5rem;
}
}

@media (width<=568px){
  .hamburger {
  padding-right:1.5rem;
}
  .mobile-nav {
  top:5rem;
}
}
`

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [plansOpen, setPlansOpen] = useState(false)
  const [schedulesOpen, setSchedulesOpen] = useState(false)
  const [resultsOpen, setResultsOpen] = useState(false)

  const closeAll = () => {
    setMobileOpen(false)
    setPlansOpen(false)
    setSchedulesOpen(false)
    setResultsOpen(false)
  }

  return (
    <>
      <style>{navbarStyles}</style>
      <header className="navbar-container">
      <div className="navbar-logo">
        <a href="#" onClick={closeAll}>
          <img src={logoImage} alt="CoreBTR logo" />
        </a>
      </div>

      <nav className={mobileOpen ? 'mobile-nav' : 'web-nav'}>
        <a href="#" onClick={closeAll}>Home</a>
        <a href="#" onClick={closeAll}>About Dr. ZV</a>
        <a href="#" onClick={closeAll}>CoreBTR Offline</a>
        <a href="#" onClick={closeAll}>CoreBTR Bootcamp</a>
        <a href="#" onClick={closeAll}>Workbooks</a>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setPlansOpen(true)}
          onMouseLeave={() => !mobileOpen && setPlansOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeAll}>
            <span className="dropdown-text">Buy New Plans</span>
            <ChevronDownIcon
              className={`arrow-icon ${plansOpen ? 'rotate' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setPlansOpen(!plansOpen)
              }}
            />
          </button>
          {plansOpen && (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setPlansOpen(true)}
              onMouseLeave={() => !mobileOpen && setPlansOpen(false)}
            >
              <a href="#" onClick={closeAll} className="dropdown-link">Solo Plans</a>
              <a href="#" onClick={closeAll} className="dropdown-link">Group Plans</a>
            </div>
          )}
        </div>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setSchedulesOpen(true)}
          onMouseLeave={() => !mobileOpen && setSchedulesOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeAll}>
            <span className="dropdown-text">Schedules</span>
            <ChevronDownIcon
              className={`arrow-icon ${schedulesOpen ? 'rotate' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setSchedulesOpen(!schedulesOpen)
              }}
            />
          </button>
          {schedulesOpen && (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setSchedulesOpen(true)}
              onMouseLeave={() => !mobileOpen && setSchedulesOpen(false)}
            >
              <a href="#" onClick={closeAll} className="dropdown-link">NEET PG Bootcamp Schedule</a>
              <a href="#" onClick={closeAll} className="dropdown-link">NEET PG 2026 Schedule</a>
            </div>
          )}
        </div>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setResultsOpen(true)}
          onMouseLeave={() => !mobileOpen && setResultsOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeAll}>
            <span className="dropdown-text">Results</span>
            <ChevronDownIcon
              className={`arrow-icon ${resultsOpen ? 'rotate' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setResultsOpen(!resultsOpen)
              }}
            />
          </button>
          {resultsOpen && (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setResultsOpen(true)}
              onMouseLeave={() => !mobileOpen && setResultsOpen(false)}
            >
              <a href="#" onClick={closeAll} className="dropdown-link">INICET May 2026</a>
            </div>
          )}
        </div>

        <a href="#" onClick={closeAll}>Blogs</a>
        <a className="login-signup-cta" href="#" onClick={closeAll}>
          Login | Signup
        </a>
      </nav>

      <div className="hamburger">
        <button className="hamburger-btn" type="button" onClick={() => setMobileOpen(!mobileOpen)}>
          <HamburgerIcon />
        </button>
      </div>
    </header>
    </>
  )
}
