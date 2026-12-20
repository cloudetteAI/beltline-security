import { PedestrianBridge } from '../art/BeltlineArt'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="kicker">Beltline Security</p>
          <h2 className="footer-title">Stay on the trail. Keep your people safe.</h2>
          <p>
            Practical Cyber 101 and AI help for Atlanta families, elders, shops,
            churches, and neighborhood groups.
          </p>
        </div>
        <div>
          <PedestrianBridge />
          <p>
            Questions start with the forms on this page. Members get a secure
            payment link by email. We never ask for card numbers on this site.
          </p>
          <p className="photo-credit">Skyline photo: Jami430, CC BY-SA 4.0</p>
        </div>
      </div>
    </footer>
  )
}
