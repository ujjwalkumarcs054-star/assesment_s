import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/bootcamp/Hero'
import Intro from '../components/bootcamp/Intro'
import Programs from '../components/bootcamp/Programs'
import Highlights from '../components/bootcamp/Highlights'
import Features from '../components/bootcamp/Features'
import Mentors from '../components/bootcamp/Mentors'
import Different from '../components/bootcamp/Different'
import ParkingNotice from '../components/bootcamp/ParkingNotice'
import JoinBootcampSection from '../components/bootcamp/JoinBootcampSection'
import FloatingButtons from '../components/FloatingButtons'

export default function BootcampPage() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <Intro />
      <Programs />
      <Highlights />
      <Features />
      <Mentors />
      <Different />
      <ParkingNotice />
      <JoinBootcampSection />
      <Footer />
      <FloatingButtons />
    </div>
  )
}
