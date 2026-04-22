import './OurSpecialFeatures.css'
import SharedCardComponent from "../SharedComponent/SharedComponent";
import CardComponent from '../CardComponent/CardComponent';

const OurSpecialFeatures = () => {
  return (
    <>
      <section>
        
   
         <div className="section-specialFeature">
              <SharedCardComponent 
        btn="Our Features"
        title="Our Special Features"
        description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!" 
         size="medium-20"
        />


         
       <CardComponent
       items={
        [
            {image:'assets/Thematic.png',
            title:'Thematic Learning',
            description:`Our curriculum is centered around engaging themes that capture children's imaginations. Each theme integrates multiple subjects, making learning enjoyable and relevant.`,
            layout:'vertical'

            },
            {image:'assets/STEAM.png',
            title:'STEAM Education',
            description:'We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills.',
            layout:'vertical'
            },
            {image:'assets/Language.png',
            title:'Language Immersion',
            description:'Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness.',
            layout:'vertical'
            },
            {image:'assets/Art.png',
            title:'Art and Creativity',
            description:'Art is celebrated at Little Learners Academy. Our art-focused activities encourage self-expression, creativity, and the appreciation of various art forms.',
            layout:'vertical'
            },
            {image:'assets/Outdoor.png',
            title:'Outdoor Education',
            description:'Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment.',
            layout:'vertical'
            },
            {image:'assets/Play.png',
            title:'Play-Based Learning',
            description:'Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment.',
            layout:'vertical'
            },
        ]
       }
       isTop='istop'/>
        
         </div>

      </section>
    </>
  )
}

export default OurSpecialFeatures
