


import { useState, useEffect } from "react" 
import ButtonSlide from "../ButtonSlide/ButtonSlide"
import CardComponent from "../CardComponent/CardComponent"
import SharedComponent from "../SharedComponent/SharedComponent"
import './OurAwards.css';

const OurAwards = ({ text }: { text: string }) => 
  {
  const allAwards = [
    {
      image: 'assets/Outstanding.png',
      title: 'Outstanding Early Childhood Education Award',
      description: "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
      layout: 'vertical'
    },
    {
      image: 'assets/STEAM.png',
      title: 'Innovative STEAM Education Award',
      description: 'Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners.',
      layout: 'vertical'
    },
    {
      image: 'assets/Environmental.png',
      title: 'Environmental Stewardship Award',
      description: 'Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students.',
      layout: 'vertical'
    }
  ] as const;

  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => 
      {
        if (window.innerWidth <= 1024) 
          {
         setVisibleCards(1);
        } 
      else 
        {
          setVisibleCards(3);
        }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () =>
     {
    setIndex((prev) => (prev + 1 >= allAwards.length ? 0 : prev + 1));
     };

  const prev = () => {
    setIndex((prev) => (prev - 1 < 0 ? allAwards.length - 1 : prev - 1));
  };

  
  const displayedItems = allAwards.slice(index, index + visibleCards);
  
 
  if (displayedItems.length < visibleCards) {
    const extra = allAwards.slice(0, visibleCards - displayedItems.length);
   
    displayedItems.push(...extra);
  }

  return (
    <>
      <section>
        <div className="section-awards">
          <SharedComponent
            btn="Our Achievements"
            title="Our Awards and Recognitions"
            description="Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our team's relentless efforts in creating an exceptional learning environment for our students."
             size="medium-20"
          />
          
          <CardComponent
            items={Array.from(displayedItems)} 
            isTop='istop'
          />

          <div className="botoom-section">
            <p>{text}</p>
            <ButtonSlide onNext={next} onPrev={prev} />
          </div>
        </div>
      </section>
    </>
  )
}

export default OurAwards