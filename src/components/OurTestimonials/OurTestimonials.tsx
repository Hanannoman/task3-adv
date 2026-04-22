
import './OurTestimonials.css';
import SharedComponent from '../SharedComponent/SharedComponent'
import CardTestinomial from '../CardTestinomial/CardTestinomial';




const OurTestimonials = () => {
  return (
    <>
      <section>

        <div className='testimonialsSection'>

          <SharedComponent btn='Their Happy Words 🤗' title='Our Testimonials' description='Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.' 
          size="medium-20"/>
          <CardTestinomial image1="assets/back.png" image2="assets/forward.png" />

        </div>

      </section>
    </>
  )
}

export default OurTestimonials
