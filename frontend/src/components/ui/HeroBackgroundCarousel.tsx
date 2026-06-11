import { useState, useEffect } from 'react';
import image1 from './image1.png';
import image2 from './image2.png';
import image3 from './image3.png';

const IMAGES = [image1, image2, image3];

export default function HeroBackgroundCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 bg-[#0A0A0A] overflow-hidden pointer-events-none">
      {IMAGES.map((img, index) => {
        let offset = '100%';
        let opacity = '0';
        
        if (index === currentIndex) {
          offset = '0%';
          opacity = '0.35'; // Visible
        } else if (index === (currentIndex - 1 + IMAGES.length) % IMAGES.length) {
          offset = '-100%';
          opacity = '0.35'; // The one sliding out needs to be visible while it slides
        } else if (index === (currentIndex + 1) % IMAGES.length) {
          offset = '100%';
          opacity = '0.35'; // The one sliding in needs to be visible while it slides
        }

        return (
          <div
            key={index}
            className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-in-out"
            style={{ 
              transform: `translateX(${offset})`,
              zIndex: index === currentIndex ? 10 : 0
            }}
          >
            <img
              src={img}
              className="w-full h-full object-cover mix-blend-overlay"
              style={{ opacity }}
              alt=""
            />
          </div>
        );
      })}
    </div>
  );
}
