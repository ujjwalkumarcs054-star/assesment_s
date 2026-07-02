import logo from '../assets/logo.png'
import heroImage from '../assets/hero.png'
import feature1 from '../assets/feature-1.jpg'
import feature2 from '../assets/feature-2.webp'
import feature3 from '../assets/feature-3.jpg'
import mentorZainab from '../assets/mentor-zainab.jpg'
import mentorRavi from '../assets/mentor-ravi.jpg'
import mentorApurv from '../assets/mentor-apurv.jpg'
import sabrAuditorium from '../assets/sabr-auditorium.png'
import cbtRoom from '../assets/cbt-room.png'

export const logoImage = logo
export const heroImageSrc = heroImage

export const appLinks = {
  downloadPage: 'https://corebtr.com/app',
  appStore: 'https://apps.apple.com',
  playStore: 'https://play.google.com/store',
  qrCodeUrl:
    'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://corebtr.com/app',
}
export const highlightImages = {
  top: sabrAuditorium,
  bottom: cbtRoom,
}

export const featureSlides = [
  {
    number: '01',
    title: 'A System That Keeps You on Track',
    body: "Even the best teaching needs the right structure to deliver results. That's where the bootcamp system supports you.",
    image: feature1,
  },
  {
    number: '02',
    title: 'An Environment Built for Focus',
    body: 'At the Vidya Jeevan Experience Centre, everything is designed to help you stay distraction-free, consistent, and fully focused on your goal.',
    image: feature2,
  },
  {
    number: '03',
    title: 'Structured, Disciplined Preparation',
    body: 'A clear plan, regular testing, and continuous feedback—so you always know where you stand and what to improve.',
    image: feature3,
  },
]

export const mentors = [
  {
    id: 1,
    name: 'Dr. Zainab Vora',
    role: 'Lead Academic Mentor',
    desc: 'Mentor who guides students with clear concepts, smart strategy, and constant support to help them stay focused and succeed..',
    tag: 'Academic Lead',
    image: mentorZainab,
    color: '#1767be',
    light: '#e8f0fb',
  },
  {
    id: 2,
    name: 'Dr. Ravi Sharma',
    role: 'Mental Strength Coach',
    desc: 'Bringing calm, discipline, and mental strength to keep you grounded under pressure.',
    tag: 'Mindset & Discipline',
    image: mentorRavi,
    color: '#1d204b',
    light: '#eeeffe',
  },
  {
    id: 3,
    name: 'Dr. Apurv Mehra',
    role: 'Resilience & Strategy Mentor',
    desc: "Guiding you with resilience, focus, and real-world perspective. Because preparation isn't just academic—it's mental.",
    tag: 'Real-World Focus',
    image: mentorApurv,
    color: '#c47d00',
    light: '#fff6e0',
  },
]

export const mentorFooterNote = {
  title: 'Why Students Choose coreBTR Bootcamp',
  intro: 'Because they get what they need:',
  bullets: ['The right teacher', 'The right system', 'The right environment'],
  closing: 'And at CoreBTR Bootcamp, they get all three.',
}

export const differentPoints = [
  {
    number: '01',
    tag: 'Not Just Lectures',
    title: 'A Complete System',
    desc: 'Bootcamp Ensures Daily Testing + Analysis + Revision',
    color: 'wd2-blue',
  },
  {
    number: '02',
    tag: 'Specific Focus',
    title: 'Exam-Specific Focus',
    desc: 'Designed Exclusively for NEET PG, INI-CET and FMGE, Not a Generic Crash Course',
    color: 'wd2-gold',
  },
  {
    number: '03',
    tag: 'Structured Day-by-Day Schedule',
    title: 'Accountability & Discipline',
    desc: 'Keeps Procrastination away & Ensures Course Completion',
    color: 'wd2-blue',
  },
  {
    number: '04',
    tag: 'Unlike Traditional Classes',
    title: 'Mentorship-Driven Learning',
    desc: 'This Program Emphasizes Strategy, Consistency & Mental Conditioning along with Academics',
    color: 'wd2-gold',
  },
  {
    number: '05',
    tag: 'From Concepts to Practice ',
    title: 'End-to-End Prep',
    desc: 'From Concepts -> Practice -> PYQs -> GTs -> Rapid Revision, Everything is Covered under One Roof',
    color: 'wd2-blue',
  },
]
