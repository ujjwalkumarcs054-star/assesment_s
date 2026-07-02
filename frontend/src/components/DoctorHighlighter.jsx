const DOCTORS = ['Dr. Zainab Vora', 'Dr. Apurv Mehra', 'Dr. Ravi Sharma']

export default function DoctorHighlighter({ text }) {
  const regex = new RegExp(`(${DOCTORS.join('|')})`, 'gi')

  return text.split(regex).map((part, index) =>
    DOCTORS.some((doc) => doc.toLowerCase() === part.toLowerCase()) ? (
      <strong key={index} className="bfc-doctor-name">
        {part}
      </strong>
    ) : (
      part
    )
  )
}
