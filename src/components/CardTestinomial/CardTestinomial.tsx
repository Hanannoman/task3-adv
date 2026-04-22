
import React, { useState } from 'react';
import './CardTestinomial.css';

interface TestimonialsProps {
  image1: string;
  image2: string;
}

const CardTestinomial = ({ image1, image2 }: TestimonialsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = [
    {
      logo: "assets/Jennifer.png",
      title: "Jennifer B",
      image: "assets/stars.png",
      paragraph: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!"
    },
    {
      logo: "assets/David.png",
      title: "David K",
      image: "assets/stars.png",
      paragraph: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment."
    },
    {
      logo: "assets/Emily.png",
      title: "Emily L",
      image: "assets/stars.png",
      paragraph: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers."
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  return (
    <div className="Container"> 
      <div className="Sub-Container"> 
        <div className="Items-Container"> 
          
          <button className="ButtonTestmonial" onClick={prevSlide}>
            <img src={image1} alt="prev" />
          </button>

          {cards.map((card, index) => (
            <div 
              key={index} 
     className={`Card ${index === currentIndex ? 'active' : ''}`}>
              <div className="logoTitle">
                <img src={card.logo} alt="logo" className="User-Logo" />
                <h3>{card.title}</h3>
              </div>
              <img src={card.image} alt="stars" className="Stars-Rating" />
              <p>{card.paragraph}</p>
            </div>
          ))}

          <button className="ButtonTestmonial" onClick={nextSlide}>
            <img src={image2} alt="next" />
          </button>

        </div>
      </div>
    </div>
  );
};

export default CardTestinomial;