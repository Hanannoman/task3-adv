import FrequentlyAsked from "../components/FrequentlyAsked/FrequentlyAsked"
import Herohome from "../components/Herohome/Herohome"
import NavigateThroughOurPages from "../components/NavigateThroughOurPages/NavigateThroughOurPages"
import OurBenefits from "../components/OurBenefits/OurBenefits"
import OurTestimonials from "../components/OurTestimonials/OurTestimonials"


const Home = () => {
  return (
    <div>
            <Herohome  image='assets/childern.png' subTitle='Welcome to Little Learners Academy' title='Where Young Minds Blossom and ' description='Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!' span='Dreams Take Flight.' image1='assets/abstract.png'/>

        <OurBenefits/>
        < OurTestimonials/>
        <FrequentlyAsked/>
      <NavigateThroughOurPages/>
    </div>
  )
}

export default Home
