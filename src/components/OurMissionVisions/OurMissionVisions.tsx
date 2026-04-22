import CardComponent from "../CardComponent/CardComponent";
import SharedCardComponent from "../SharedComponent/SharedComponent";
import'./OurMissionVisions.css'

const OurMissionVisions = () => {
  return (
    <>
      <section>

        <div className="section-mission">
           <SharedCardComponent 
        btn="Mission & Visions"
        title="Our Mission & Visions"
        description="We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth." 
        size="medium-16"
        />
        
       <CardComponent
       items={
        [
            {image:'assets/mission.png',
            title:'Mission',
            description:'At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey.',
            layout:'horizontal'

            },
            {image:'assets/vission.png',
            title:'Vision',
            description:'Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity.',
            layout:'horizontal'
            }
        ]
       }
       isTop='isside'
       />
       </div>
      </section>
    </>
  )
}

export default OurMissionVisions
