import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="footer">
    <div className="container">
      <div className="row gy-5">
        <div className="col-lg-5"><Link className="brand brand-light" to="/">LUXECARE<span>EST. WITH CARE</span></Link><p className="footer-intro">Care for the pieces that make you, you. Thoughtful garment care, beautifully considered.</p>
          <div className="socials"><a href="https://instagram.com" aria-label="Instagram"><i className="bi bi-instagram"/></a><a href="https://facebook.com" aria-label="Facebook"><i className="bi bi-facebook"/></a><a href="https://pinterest.com" aria-label="Pinterest"><i className="bi bi-pinterest"/></a></div>
        </div>
        <div className="col-6 col-lg-2"><h6>EXPLORE</h6><Link to="/services">Our services</Link><Link to="/about">Our story</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link></div>
        <div className="col-6 col-lg-2"><h6>HELP</h6><Link to="/booking">Book a service</Link><Link to="/track-order">Track an order</Link><a href="mailto:hello@luxecare.com">FAQs & support</a></div>
        <div className="col-lg-3"><h6>COME SAY HELLO</h6><p>Monday – Saturday<br/>9:00 AM – 7:00 PM</p><a href="mailto:hello@luxecare.com">hello@luxecare.com</a><p className="mt-3">Layyah, Punjab, Pakistan</p></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} LUXECARE. All rights reserved.</span><span>MADE WITH INTENTION. CARED FOR WITH LOVE.</span></div>
    </div>
  </footer>;
}
