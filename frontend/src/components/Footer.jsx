import { InstagramIcon, YouTubeIcon } from './Icons'
import { logoImage } from '../data/content'

const footerStyles = `
.footer-container {
  background-color:#000;
  width:100%;
}

.footer-content {
  grid-template-columns:repeat(6,1fr);
  gap:3rem;
  width:100%;
  margin:0 auto;
  padding:2rem;
  display:grid;
}

.footer-about {
  flex-direction:column;
  gap:1.5rem;
  display:flex;
}

.footer-logo img {
  background-color:#fff;
  border-radius:10px;
  width:200px;
  padding:10px;
}

.footer-social {
  gap:1rem;
  margin-top:.5rem;
  display:flex;
}

.social-icon {
  color:#1767be;
  background:#fff;
  border-radius:50%;
  justify-content:center;
  align-items:center;
  width:40px;
  height:40px;
  font-size:18px;
  text-decoration:none;
  transition:all .3s;
  display:flex;
}

.social-icon:hover {
  color:#fff;
  background:#1767be;
  transform:translateY(-3px);
  box-shadow:0 5px 15px #1676e466;
}

.footer-section {
  flex-direction:column;
  gap:1rem;
  display:flex;
}

.footer-title {
  color:#fff;
  margin:0 0 .5rem;
  padding-bottom:.8rem;
  font-size:18px;
  font-weight:600;
  position:relative;
}

.footer-title:after {
  content:"";
  background:#feb122;
  border-radius:2px;
  width:50px;
  height:4px;
  position:absolute;
  bottom:0;
  left:0;
}

.footer-links {
  flex-direction:column;
  gap:.8rem;
  margin:0;
  padding:0;
  list-style:none;
  display:flex;
}

.footer-links li a {
  color:#fff;
  font-size:15px;
  text-decoration:none;
  transition:all .3s;
  display:inline-block;
  position:relative;
}

.footer-links li a:before {
  content:"→";
  opacity:0;
  color:#feb122;
  transition:all .3s;
  position:absolute;
  left:-20px;
}

.footer-links li a:hover {
  color:#feb122;
  padding-left:20px;
}

.footer-links li a:hover:before {
  opacity:1;
  left:0;
}

.footer-contact {
  flex-direction:column;
  gap:1rem;
  margin:0;
  padding:0;
  list-style:none;
  display:flex;
}

.footer-bottom {
  text-align:center;
  background-color:#000;
  border-top:1px solid #fff;
  padding:1.5rem 10px;
}

.footer-bottom p {
  color:#f1f2f6;
  margin:0;
  font-size:16px;
}

.footer-bottom span {
  color:#feb122;
}

.footer-bottom a {
  color:#fff;
}

@media (width<=1024px){
  .footer-content {
  gap:1rem;
  width:100%;
}
  .footer-bottom-links {
  padding-top:10px;
}
}

@media (width<=868px){
  .footer-logo img {
  width:180px;
}
  .footer-content {
  grid-template-columns:repeat(3,1fr);
  padding:2rem 1rem;
}
}

@media (width<=500px){
  .footer-content {
  grid-template-columns:1fr;
}
}
`

export default function Footer() {
  return (
    <>
      <style>{footerStyles}</style>
      <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section footer-about">
          <div className="footer-logo">
            <a href="#">
              <img src={logoImage} alt="CoreBTR logo" />
            </a>
          </div>
          <div className="footer-social">
            <a href="https://www.instagram.com/corebtr/" target="_blank" className="social-icon" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://www.youtube.com/@corebtrbyzainabvora" target="_blank" className="social-icon" aria-label="YouTube">
              <YouTubeIcon />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Explore</h3>
          <ul className="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Blogs</a></li>
            <li><a href="#">Reviews</a></li>
            <li><a href="#">Gallery</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Study Resources</h3>
          <ul className="footer-links">
            <li><a href="#">Workbooks</a></li>
            <li><a href="#">CoreBTR Offline</a></li>
            <li><a href="#">CoreBTR Bootcamp</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Plans & Purchases</h3>
          <ul className="footer-links">
            <li><a href="#">Solo Plans</a></li>
            <li><a href="#">Group Plans</a></li>
            <li><a href="#">Shipping & Delivery</a></li>
            <li><a href="#">Cancellation & Refund</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Support</h3>
          <ul className="footer-links">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ&apos;s</a></li>
            <li><a href="#">Device Policy</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Legal & Updates</h3>
          <ul className="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Fair Usage Policy</a></li>
            <li><a href="#">Newsletter</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CoreBTR, All rights reserved.</p>
      </div>
    </footer>
    </>
  )
}
