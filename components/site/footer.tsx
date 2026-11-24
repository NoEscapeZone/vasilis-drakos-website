export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <img src="/mainlogo2.png" alt="Vasilis Drakos" className="footer-logo" />
        <nav className="footer-links" aria-label="Footer">
          <a href="#about">About</a><a href="#services">Services</a><a href="#process">Process</a>
          <a href="#skills">Skills</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
        </nav>
      </div>
      <p className="footer-bottom">Copyright Vasilis Drakos {new Date().getFullYear()} &copy; - Software Solutions</p>
    </footer>
  )
}
