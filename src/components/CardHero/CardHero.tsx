
import'./CardHero.css';
const CardHero = () => {
    const cards=
    [
         {
         count:"+7000",
         desc:"Students Passed Out"
        },
        {
         count:"+37",
         desc:"Awards & Recognitions"
        }
        ,
        {
        count:"+15",
        desc:"Experience Educators"
        }
        ]

  return (
    <>
 
      <div className='cardHero'>
        {
            cards.map((card,index)=>{
                return(
                    <div className='paragraphTitle' key={index} >
                        <h3 >{card.count}</h3>
                        <p >{card.desc}</p>
                    </div>
                )
            })
        }
      </div>
      
    </>
  )
}

export default CardHero
