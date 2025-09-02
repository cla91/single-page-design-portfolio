import { Logo } from "../assets/images/images";

export default function Nav() {
  return (
    <nav className="nav">
      <a href="/" aria-label="Go Home" className="logo">
        <img src={Logo} alt="Logo" />
      </a>
      <a href="#" className="cta-dark">
        Free consulation
      </a>
    </nav>
  );
}
