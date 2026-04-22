import Events from "../components/Events/Events"
import ExtracurricularActivities from "../components/ExtracurricularActivities/ExtracurricularActivities"
import SharedHero from "../components/SharedHero/SharedHero"
import StudentSupport from "../components/StudentSupport/StudentSupport"


const StudentLife = () => {
  return (
    <>
     <SharedHero image="assets/AbstracDesign.png"
           btn="Enriching Student Life"
            title="Embracing Learning with Discovery and Joy" 
            description="Welcome to our Student Life page, where the magic of childhood comes alive through the enriching experiences and adventures that our students embark on each day. At our kindergarten school, we believe that learning goes beyond textbooks, and we strive to create a holistic and engaging environment that nurtures every aspect of a child's development."
            />  
            <ExtracurricularActivities/>
            <Events/>
            <StudentSupport/>
    </>
  )
}

export default StudentLife
