import Footer from "../components/Footer/Footer"
import NavBar from "../components/NavBar/NavBar"
import OurRoomsGallery from "../components/OurRoomsGallery/OurRoomsGallery"
import OurSpecialFeatures from "../components/OurSpecialFeatures/OurSpecialFeatures"
import SharedHero from "../components/SharedHero/SharedHero"
import WhatStudentsLearn from "../components/WhatStudentsLearn/WhatStudentsLearn"


const Academic = () => {
  return (
    <>
   
       <SharedHero image="assets/AbstracDesign.png"
           btn="Academics"
            title="Nurturing Young Minds for Success" 
            description="Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten school's academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration."
            />  
             <OurSpecialFeatures /> 
             <WhatStudentsLearn /> 
             <OurRoomsGallery />
            

    </>
  )
}

export default Academic
