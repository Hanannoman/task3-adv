import OurAwards from "../components/OurAwards/OurAwards"
import OurHistory from "../components/OurHistory/OurHistory"
import OurMissionVisions from "../components/OurMissionVisions/OurMissionVisions"
import OurTeamMembers from "../components/OurTeamMembers/OurTeamMembers"
import SharedHero from "../components/SharedHero/SharedHero"


const About = () => {
  return (
    <div>

    <SharedHero image="assets/AbstracDesign.png"
     btn="Overview"
      title="Welcome to Little Learners Academy" 
      description="A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social, emotional, and physical development, ensuring that each child reaches their full potential."
      />
      <OurMissionVisions/>
      <OurAwards text="8 More Awards" />
      <OurHistory/>
      <OurTeamMembers/>
    </div>
  )
}

export default About
