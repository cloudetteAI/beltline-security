import { PedestrianBridge } from '../art/BeltlineArt'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="kicker">Beltline Security</p>
          <h2 className="footer-title">Clear guidance for Atlanta homes, shops, and gathering places.</h2>
          <p>
            Practical Cyber 101 and AI help for Atlanta families, elders, shops,
            churches, and neighborhood groups.
          </p>
        </div>
        <div>
          <PedestrianBridge />
          <p>
            Start with a form on this site. Members receive a secure payment
            link by email. Card numbers are never collected here.
          </p>
          <p className="photo-credit">Skyline photo: Jami430, CC BY-SA 4.0</p>
        </div>
      </div>
    </footer>
  )
}
