import type { ReactNode } from 'react';
import'./SharedHero.css';

interface HeroProps{
    image:string;
    btn:string;
    title:string;
    description:string;
    children?:ReactNode
}

const SharedHero = ({image,btn,title,description}:HeroProps) => {
  return (
    <>
      <section>
        <div className='heroShared'>
            <div className='Hero'>
             <img src={image} alt="imageHero"  className='imageHero'/>
             <div className='btnTitle'>
                <button>{btn}</button>
                <h1>{title}</h1>
               </div>

             <p>{description}</p>
            </div>

        </div>
    
      </section>
    </>
  )
}

export default SharedHero
