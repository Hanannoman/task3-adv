
import CardWithTwoImage from "../CardWithTwoImage/CardWithTwoImage"
import SharedComponent from "../SharedComponent/SharedComponent"
import './WhatStudentsLearn.css'


const WhatStudentsLearn = () => {
  return (
    <>
     <section>

        <div className="sectin-learn">
            <SharedComponent 
            btn="Our Features"
            title="What Students Learn"
            description="At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include"
             size="medium-20"
            />
                
       <CardWithTwoImage
       items={
        [
            {
            image:'assets/LanguageArts.png',
            title:'Language Arts',
            description:'Reading, writing, storytelling, and communication skills.',
            photo:"assets/Shape1.png"
           

            },
            {image:'assets/Mathematics.png',
            title:'Mathematics',
            description:'Number sense, basic operations, problem-solving, and logic.',
            photo:"assets/Shape1.png"

           
            },
            {image:'assets/Science.png',
            title:'Science',
            description:'Exploring the natural world through hands-on experiments and investigations.',
            photo:"assets/Shape1.png"

        
            },
            {image:'assets/Social.png',
            title:'Social Studies',
            description:'Cultivating an understanding of diverse cultures and communities.',
            photo:"assets/Shape1.png"

          
            },
            {image:'assets/ArtsandCrafts.png',
            title:'Arts and Crafts',
            description:'Encouraging creativity through various art forms and crafts.',
            photo:"assets/Shape1.png"

           },
            {image:'assets/Physical.png',
            title:'Physical Education',
            description:'Promoting physical fitness, coordination, and teamwork.',
            photo:"assets/Shape1.png"

            },
        ]
        
       }
       shapstyle="shape"
    />
            
            </div>    

            </section> 
    </>
  )
}

export default WhatStudentsLearn
