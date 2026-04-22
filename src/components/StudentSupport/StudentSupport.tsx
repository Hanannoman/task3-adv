import CardComponent from "../CardComponent/CardComponent"
import SharedComponent from "../SharedComponent/SharedComponent"


const StudentSupport = () => {
  return (
    <>
     <section>

        
         <div className="section-specialFeature">
              <SharedComponent 
        btn="Our Features"
        title="Extracurricular Activities"
        description="At Little Learners Academy, we believe in nurturing well-rounded individuals. Our extracurricular activities offer a diverse range of experiences that complement our academic curriculum and encourage students to explore their interests and passions. We offer a wide array of extracurricular activities, including"
         size="medium-20" 
        />


         
       <CardComponent
       items={
        [
            {image:'assets/Counseling.png',
            title:'Counseling',
            description:`Professional counselors offer guidance and support to students, addressing their emotional and social well-being.`,
            layout:'vertical'

            },
            {image:'assets/Thematic.png',
            title:'Learning Support',
            description:'Our educators provide additional assistance to students who may require extra support in their academic journey.',
            layout:'vertical'
            },
            {image:'assets/parent.png',
            title:'Parent-Teacher Collaboration',
            description:`We foster a strong partnership with parents to ensure seamless communication and mutual support in a child's development.`,
            layout:'vertical'
            }
            ]
       }
       isTop='istop'/>
        
         </div>

        </section> 
    </>
  )
}

export default StudentSupport
