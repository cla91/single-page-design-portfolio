import Service from "./Service";
import {
  appsImg,
  graphicDesignImg,
  illustrationsImg,
  motionGraphicsImg,
  photographyImg,
  uiuxImg,
} from "../assets/images/images";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Design solutions made easy</h1>
        <p>
          With over ten years of experience in various design disciplines, I’m
          your one-stop shop for your design needs.
        </p>
      </div>
      <ul className="services-section">
        <div className="elem-4">
          <Service imgSrc={graphicDesignImg} className={"graphic-design"}>
            Graphic Design
          </Service>
          <div className="elem-3">
            <Service imgSrc={uiuxImg} className={"ui-ux"}>
              UI/UX
            </Service>
            <Service imgSrc={appsImg} className={"apps"}>
              Apps
            </Service>
            <Service imgSrc={illustrationsImg} className={"illustrations"}>
              Illustrations
            </Service>
          </div>
        </div>
        <div className="elem-2">
          <Service imgSrc={photographyImg} className={"photography"}>
            Photography
          </Service>
          <Service imgSrc={motionGraphicsImg} className={"motion-graphics"}>
            Motion Graphics
          </Service>
        </div>
      </ul>
    </section>
  );
}
