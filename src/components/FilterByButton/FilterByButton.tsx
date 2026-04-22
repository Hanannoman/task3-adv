

import { useState, useEffect } from 'react';
import ButtonSlide from '../ButtonSlide/ButtonSlide';
import './FilterByButton.css';


interface FilterItem {
    image: string[];
    title: string;
    description: string;
}

const buttons = [
   { btn: "All" },
   { btn: "Classrooms" },
   { btn: "Library" },
   { btn: "Science Lab" },
   { btn: "Computer Lab" },
   { btn: "Garden and Nature Area" }
]

const CardsFilter: FilterItem[] = [
    {
        image: ["assets/Image1classrom.png", "assets/Image2classrom.png", "assets/Image3classrom.png", "assets/Image4classrom.png", "assets/teacher1.png", "assets/teacher2.png"],
        title: "Classrooms",
        description: "Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement."
    },
    {
        image: ["assets/Image1library.png", "assets/Image2library.png", "assets/Image3library.png","assets/Image4llibrary.png"  ,"assets/teacher1.png", "assets/teacher2.png"],
        title: "Library",
        description: "Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development."
    },
    {
       image: ["assets/Image1science.png", "assets/Image2science.png", "assets/Image3science.png", "assets/Image4science.png","assets/teacher1.png", "assets/teacher2.png"],
       title: "Science Lab",
       description: "Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way."
   },
   {
       image: ["assets/Image1computer.png", "assets/Image2computer.png", "assets/Image3computer.png", "assets/Image4computer.png" ,"assets/teacher1.png", "assets/teacher2.png"],
       title: "Computer Lab",
       description: "Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills"
   },
   {
       image: ["assets/Image1garden.png", "assets/Image2garden.png", "assets/Image3garden.png", "assets/Image4garden.png" ,"assets/teacher1.png", "assets/teacher2.png"],
       title: "Garden and Nature Area",
       description: "Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment."
   },
]

const GalleryItem = ({ filter }: { filter: FilterItem }) => {
    const [index, setIndex] = useState(0);
    const [visibleImages, setVisibleImages] = useState(4);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 1024) {
                setVisibleImages(1); 
            } else {
                setVisibleImages(4);
            }
        };

        handleResize(); 
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const next = () => {
        setIndex((prev) =>
            prev + 1 >= filter.image.length ? 0 : prev + 1
        );
    };

    const prev = () => {
        setIndex((prev) =>
            prev - 1 < 0 ? Math.max(filter.image.length - 1, 0) : prev - 1
        );
    };

   
    let displayedImages = filter.image.slice(index, index + visibleImages);

  
    if (displayedImages.length < visibleImages) {
        const extra = filter.image.slice(0, visibleImages - displayedImages.length);
        displayedImages = [...displayedImages, ...extra];
    }

    return (
        <div className='second-section-filter'>
            <div className='images-filter'>
                {displayedImages.map((item: string, idx: number) => {
                    return (
                        <img src={item} alt="image-card" key={idx} />
                    )
                })}
            </div>
            <div className='bottom-sec'>
                <div className='tit-btn'>
                    <h3>{filter.title}</h3>
                    <ButtonSlide onNext={next} onPrev={prev} />
                </div>
                <p>{filter.description}</p>
            </div>
        </div>
    );
};

const FilterByButton = () => {
    const [type, setType] = useState<string>("All");
    const filterCard = type === "All" ? CardsFilter : CardsFilter.filter(card => card.title === type);

    return (
        <>
            <div className="section-filter">
                <div className='button-filter'>
                    {buttons.map((buton, index) => (
                        <button 
                            key={index} 
                            onClick={() => setType(buton.btn)} 
                            className={type === buton.btn ? "active-btn" : ""}
                        >
                            {buton.btn}
                        </button>
                    ))}
                </div>

                <div className='section-two'>
                    {filterCard.map((filter, index) => (
                        <GalleryItem key={index} filter={filter} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default FilterByButton;