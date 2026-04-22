import CardWithTwoImage from "../CardWithTwoImage/CardWithTwoImage"
import SharedComponent from "../SharedComponent/SharedComponent"
import'./Events.css';
const Events = () => {
  return (
    <>

 <section>

        <div className="section-specialFeature">
            <SharedComponent 
            btn="Our Features"
            title="Events & Celebrations"
            description="At Little Learners Academy, we celebrate every milestone and create cherished memories for our students. Throughout the year, we host a variety of events and celebrations that bring the entire school community together. Some of our memorable events include"
             size="medium-20"
            />
                
       <CardWithTwoImage
       items={
        [
            {
            image:'assets/Annual.png',
            title:'Annual Sports Day',
            description:'A day filled with friendly competition, team spirit, and sportsmanship.',
            photo:"assets/shape2.png"
           

            },
            {image:'assets/Cultural.png',
            title:'Cultural Festivals',
            description:'Celebrations of diverse cultural festivals, promoting cultural exchange and appreciation.',
            photo:"assets/shape2.png"
           
            },
            {image:'assets/ArtExhibitions.png',
            title:'Art Exhibitions',
            description:`Showcasing our students' artistic talents through exhibitions and displays.`,
            photo:"assets/shape2.png"
        
            },
            {image:'assets/ScienceFair.png',
            title:'Science Fair',
            description:'A platform for budding scientists to present their innovative projects and experiments.',
            photo:"assets/shape2.png"
          
            },
            {image:'assets/InternationalDay.png',
            title:'International Day',
            description:'A vibrant celebration of our diverse community, embracing cultures from around the world.',
            photo:"assets/shape2.png"
           },
            {image:'assets/GraduationCeremony.png',
            title:'Graduation Ceremony',
            description:'A significant milestone as our Kindergarten students prepare to embark on their academic journey.',
            photo:"assets/shape2.png"
            },
        ]
       }
       shapstyle="shape-2"
    />
            
            </div>    

            </section> 

    </>
  )
}

export default Events
