import { aboutImg } from "../assets/images/images";

export default function About() {
  return (
    <section className="about">
      <img src={aboutImg} alt="Profile photo" className="about__img" />
      <div className="about__content">
        <div className="about__description">
          <h2>I’m Amy, and I’d love to work on your next project</h2>
          <p>
            I love working with others to create beautiful design solutions.
            I’ve designed everything from brand illustrations to complete mobile
            apps. I’m also handy with a camera!
          </p>
        </div>
        <a href="" className="cta-red">
          Free Consultation
        </a>
      </div>
    </section>
  );
}
