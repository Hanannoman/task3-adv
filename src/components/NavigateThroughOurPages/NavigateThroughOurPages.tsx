
import CardNavigate from "../CardNavigate/CardNavigate"
import SharedComponent from "../SharedComponent/SharedComponent"
import './NavigateThroughOurPages.css'

const NavigateThroughOurPages = () => {
  return (
    <>
    <section>
        <div className="navigateSection">
             <SharedComponent
            btn="Explore More"
            title="Navigate through our Pages"
            description="Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school"
             size="medium-20"
          />
        <CardNavigate/>
        </div>
    </section>
    </>
  )
}

export default NavigateThroughOurPages
