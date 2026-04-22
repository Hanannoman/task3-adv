
import './ButtonSlide.css';

const iconButton = [
  { icon: "assets/back.png" }, 
  { icon: "assets/forward.png" }
];

const ButtonSlide = ({ onNext, onPrev }: { onNext: () => void; onPrev: () => void }) => {
  return (
    <>
      <div className="button-slide">
        {iconButton.map((item, index) => {
          return (
            <button 
              key={index} 
              onClick={index === 0 ? onPrev : onNext} 
            >
              <img src={item.icon} alt={index === 0 ? "back" : "forward"} />
            </button>
          );
        })}
      </div>
    </>
  );
};

export default ButtonSlide;