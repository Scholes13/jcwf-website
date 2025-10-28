import React, { createContext, useContext, useState } from 'react';

const CarouselContext = createContext();

export const useCarousel = () => {
  const context = useContext(CarouselContext);
  if (!context) {
    return { currentSlide: 0 };
  }
  return context;
};

export const CarouselProvider = ({ children }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <CarouselContext.Provider value={{ currentSlide, setCurrentSlide }}>
      {children}
    </CarouselContext.Provider>
  );
};
