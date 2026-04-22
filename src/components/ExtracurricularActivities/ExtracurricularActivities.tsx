
import SharedCardComponent from "../SharedComponent/SharedComponent";
import CardComponent from '../CardComponent/CardComponent';
const ExtracurricularActivities = () => {
  return (
    <>
    <section>
   
         <div className="section-specialFeature">
              <SharedCardComponent 
        btn="Our Features"
        title="Extracurricular Activities"
        description="At Little Learners Academy, we believe in nurturing well-rounded individuals. Our extracurricular activities offer a diverse range of experiences that complement our academic curriculum and encourage students to explore their interests and passions. We offer a wide array of extracurricular activities, including"
         size="medium-20" 
        />


         
       <CardComponent
       items={
        [
            {image:'assets/Environmental.png',
            title:'Sports and Athletics',
            description:`Students can participate in various sports, from soccer and basketball to gymnastics and yoga. Sports help promote teamwork, physical fitness, and a sense of discipline.`,
            layout:'vertical'

            },
            {image:'assets/Art.png',
            title:'Art and Creativity',
            description:'Our art classes and creative workshops provide a platform for students to express their creativity through painting, drawing, and other artistic forms.',
            layout:'vertical'
            },
            {image:'assets/music.png',
            title:'Music and Performing Arts',
            description:'Students can discover their musical talents through singing, playing musical instruments, and participating in drama and theater performances.',
            layout:'vertical'
            },
            {image:'assets/Language.png',
            title:'Language Clubs',
            description:'Language clubs offer an opportunity for students to immerse themselves in different languages and cultures, fostering global awareness.',
            layout:'vertical'
            },
            {image:'assets/Lab.png',
            title:'Science Club',
            description:'The science club allows young scientists to explore the wonders of science through fun experiments and hands-on learning.',
            layout:'vertical'
            },
            {image:'assets/cooking.png',
            title:'Cooking and Culinary Arts',
            description:'Cooking classes introduce students to the joys of preparing and tasting delicious and healthy meals.',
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

export default ExtracurricularActivities
