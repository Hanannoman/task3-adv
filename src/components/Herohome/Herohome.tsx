
import './Herohome.css'
import CardHero from '../CardHero/CardHero';
interface HerpProps{
  image:string;
  image1:string;
  subTitle:string;
  title:string;
  description:string;
  span:string

}

const Herohome = ({image,subTitle,title,description,span, image1}:HerpProps) => {
  return (
   <section>
  <div className='heroSection'>

    <div className='heroImage'>
    <img src={image} alt="image" className='imagehero'/>
    <img src={ image1} alt="image1" className='imageheroabstract'/>
    </div>
    <div className='heroTitles'>
    <span className='subTitle'>{subTitle}</span>
   <h1>{title}<span className='spanH1'>{span}</span></h1>
   <p className='paragraphHero'>{description}</p>

    <CardHero/>
    
</div>
  </div>



   </section>
  )
}

export default Herohome
