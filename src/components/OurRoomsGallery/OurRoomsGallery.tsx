
import SharedComponent from '../SharedComponent/SharedComponent'
import FilterByButton from '../FilterByButton/FilterByButton'
import'./OurRoomsGallery.css'

const OurRoomsGallery = () => {
  return (
    <>
      <section>
        <div className='section-room'>
            <SharedComponent
            btn='Our Gallery'
            title='Our Rooms Gallery'
            description='Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school.'
             size="medium-20"/>
            <FilterByButton/>
        </div>
        
      </section>
    </>
  )
}

export default OurRoomsGallery
