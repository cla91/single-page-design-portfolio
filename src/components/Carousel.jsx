import { useEffect, useRef, useState } from "react";
import { iconArrowLeft, iconArrowRight } from "../assets/images/images";
import { img1, img2, img3, img4, img5 } from "../assets/images/images";

const carouselImgArray = [img1, img2, img3, img4, img5];
const middleIndex = Math.floor(carouselImgArray.length / 2);
const arrayLength = carouselImgArray.length;

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(middleIndex);
  const [slideWidth, setSlideWidth] = useState(0);
  const [gapWidth, setGapWidth] = useState(0);
  const slidesRef = useRef(null);

  useEffect(() => {
    const updateSlideDimensions = () => {
      if (slidesRef.current) {
        const slide = slidesRef.current.querySelector(".slide");

        if (slide) {
          const slideEl = slide.getBoundingClientRect();
          const gap = parseFloat(getComputedStyle(slidesRef.current).gap) || 0;
          setSlideWidth(slideEl.width);
          setGapWidth(gap);
        }
      }
    };
    const timer = setTimeout(updateSlideDimensions, 200);
    window.addEventListener("resize", updateSlideDimensions);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateSlideDimensions);
    };
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % arrayLength);
  };
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + arrayLength) % arrayLength);
  };

  const totalStepWidth = slideWidth + gapWidth;

  return (
    <div className="carousel-container">
      <div
        ref={slidesRef}
        className="carousel-slides"
        style={{
          transform: `translateX(calc(50% - ${
            currentIndex * totalStepWidth + slideWidth / 2
          }px))`,
        }}
      >
        {carouselImgArray.map((img, index) => (
          <div
            className={`slide ${currentIndex === index ? "active" : ""}`}
            key={img}
          >
            <img src={img} alt={`slide ${index + 1}`} />
          </div>
        ))}
      </div>

      <div className="carousel_btn-container">
        <button onClick={handlePrev} className="carousel_btn">
          <img src={iconArrowLeft} alt="" />
        </button>
        <button onClick={handleNext} className="carousel_btn">
          <img src={iconArrowRight} alt="" />
        </button>
      </div>
    </div>
  );
}
