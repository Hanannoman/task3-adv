import './Footer.css';



import FSCInFooter from '../FSCInFooter/FSCInFooter';
import SSnFooter from '../SSnFooter/SSnFooter';
interface FooterProps{
  paragraph:string;
}
const icons=[{
  icon:'assets/facebook.png'
},
{
  icon:'assets/twitter.png'
},
{
  icon:'assets/linked.png'
},
]
const buttons=[
  {
    text:"Terms of Service "
  },
  {
    text:"Privacy Policy"
  },
  {
    text:"Cookie Policy"
  }
]
const Footer = ({paragraph}: FooterProps) => {
  return (
 <>
 <section>
    <div className='foter'>
      <div className='footerSection'>
       <div className='firstSectionFooter'>
      <FSCInFooter image='assets/Logo.png' description='We believe in the power of play to foster creativity, problem-solving skills, and imagination.' />
      <SSnFooter/>
    </div>
    
     <div className='secondSectionFooter'>
      <div className='buttonsFooter'>
      {
        buttons.map((btn,index)=>{
          return(
            <button key={index}>{btn.text}</button>
          )
        })
      }
       
        </div>
        <div className='social'>
          {icons.map((ico,index)=>{
            return(
            <button key={index} ><img src={ico.icon} alt="icons" className='ftl-icon' /></button>
          )
          })}
          </div>
          </div>
 <p className='paragraphFooter '>{paragraph}</p>
    </div>
    
    </div>
   
 
 </section>
 
 </>
  )
}

export default Footer