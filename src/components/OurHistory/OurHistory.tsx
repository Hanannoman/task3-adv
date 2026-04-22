import CardAndTitleHistory from '../CardAndTitleHistory/CardAndTitleHistory'
import SharedComponent from '../SharedComponent/SharedComponent'
import './OurHistory.css'

const OurHistory = () => {
  return (
    <>
      <section>
       <div className='section-history'>
         <SharedComponent 
        btn='Our Progressive Journey'
          title='Our History'
          description='Founded with a passion for early education in 2005, our kindergarten school boasts a rich history of empowering young learners to reach their potential through innovative teaching methods and a supportive learning environment'
           size="medium-20"
          />
          <CardAndTitleHistory
          items={
            [
                {
                    year:2023,
                 title:"Resilience and Future Horizons",
                 text:"Adapting to new challenges, we remained committed to our mission of providing an exceptional early education. Looking ahead with optimism, we envision a future filled with boundless possibilities as we continue shaping the leaders and thinkers of tomorrow.",
                    abstract:'assets/AbstractSquare.png'
                },
                {
                    year:2017,
                 title:"Innovation and Technology",
                 text:"Innovation became the driving force behind our kindergarten's progress from 2016 to 2020. Embracing the latest educational technologies, we crafted engaging and interactive learning experiences for our students.",
                    abstract:'assets/AbstractSquare.png'
                },
                {
                    year:2012,
                 title:"Expansion and Recognition",
                 text:"These years marked as a period of expansion and recognition for our school. As we extended our facilities and enhanced our curriculum, we received accolades for our commitment to quality education and innovative teaching methodologies.",
                 abstract:'assets/AbstractSquare.png'
                    
                },
                {
                    year:2005,
                 title:"Inception and Growth",
                 text:"Established in 2005, our kindergarten school began its journey with a vision to provide a nurturing space for young minds to explore, learn, and grow. Over the next five years, we witnessed significant growth.",
                 abstract:'assets/AbstractSquare.png'
                    
                },
            ]
          }/>
       </div>
        
      </section>
    </>
  )
}

export default OurHistory
