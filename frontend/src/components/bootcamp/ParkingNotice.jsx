
const parkingNoticeStyles = `
.parking-notice {
  width:100%;
  padding:2rem 1rem;
}

.parking-notice-card {
  background:#fff8e6;
  border:1px solid #ffd666;
  border-radius:16px;
  max-width:1500px;
  margin:0 auto;
  padding:2rem;
  box-shadow:0 8px 24px #0000000f;
}

.parking-icon {
  margin-bottom:.75rem;
  font-size:2rem;
}

.parking-notice-card h3 {
  color:#b45309;
  margin:0 0 1.5rem;
  font-size:1.75rem;
  font-weight:700;
}

.parking-item {
  margin-bottom:1.5rem;
}

.parking-item:last-child {
  margin-bottom:0;
}

.parking-item h4 {
  color:#111827;
  margin-bottom:.5rem;
  font-size:1.1rem;
  font-weight:600;
}

.parking-item p {
  color:#3f3f3f;
  margin:0;
  font-size:.95rem;
  line-height:1.7;
}

@media (width<=768px){
  .parking-notice-card {
  padding:1.5rem;
}
  .parking-notice-card h3 {
  font-size:1.4rem;
}
  .parking-item h4 {
  font-size:1rem;
}
  .parking-item p {
  font-size:.9rem;
}
}
`

export default function ParkingNotice() {
  return (
    <>
      <style>{parkingNoticeStyles}</style>
      <section className="parking-notice">
      <div className="parking-notice-card">
        <div className="parking-icon">⚠️</div>
        <h3>Parking Information</h3>
        <div className="parking-item">
          <h4>No On-Campus Parking</h4>
          <p>Parking facilities are not available within the Vidya Jeevan premises.</p>
        </div>
        <div className="parking-item">
          <h4>Parking at Your Own Risk</h4>
          <p>
            Vehicles parked outside the premises are solely the responsibility of their owners. Vidya Jeevan, its management, and staff shall not be liable for any loss, theft, damage, or other incidents involving parked vehicles.
          </p>
        </div>
      </div>
    </section>
    </>
  )
}
