import { useEffect, useState, useRef } from "react";
import { slidesData } from "../db/server";
import CarouselItem from "./components/CarouselItem";

const Carousel = () => {
  const [slides, setSlides] = useState(slidesData);
  const [activeIndex, setActiveIndex] = useState(4); // default like original (5th active)
  const autoRef = useRef(null);
  const nextSlide = () => {
    setSlides((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const prevSlide = () => {
    setSlides((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, prev.length - 1)];
    });
  };

  // Auto-slide
  useEffect(() => {
    autoRef.current = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(autoRef.current);
  }, []);

  return (
    <main id="app">
      <section className="carousel">
        <ul className="carousel__list">
          {slides.map((slide, index) => (
            <CarouselItem
              key={index}
              {...slide}
              active={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </ul>
        <div className="carousel__nav">
          <button className="prev" onClick={prevSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M9.586 4l-6.586 6.586a2 2 0 0 0 0 2.828l6.586 6.586a2 2 0 0 0 2.18 .434l.145 -.068a2 2 0 0 0 1.089 -1.78v-2.586h7a2 2 0 0 0 2 -2v-4l-.005 -.15a2 2 0 0 0 -1.995 -1.85l-7 -.001v-2.585a2 2 0 0 0 -3.414 -1.414z" />
            </svg>
            <span>prev</span>
          </button>
          <button className="next" onClick={nextSlide}>
            <span>next</span>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M12.089 3.634a2 2 0 0 0 -1.089 1.78l-.001 2.586h-6.999a2 2 0 0 0 -2 2v4l.005 .15a2 2 0 0 0 1.995 1.85l6.999 -.001l.001 2.587a2 2 0 0 0 3.414 1.414l6.586 -6.586a2 2 0 0 0 0 -2.828l-6.586 -6.586a2 2 0 0 0 -2.18 -.434l-.145 .068z" />
            </svg>
          </button>
        </div>
      </section>
    </main>
  );
};

export default Carousel;
