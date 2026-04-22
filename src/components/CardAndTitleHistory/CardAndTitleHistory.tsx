import './CardAndTitleHistory.css'

interface CardHistoryItem{
    year:number;
    title:string;
    text:string
    abstract:string

}
 interface CardHistoryArray
{
    items:CardHistoryItem[]
}

const CardAndTitleHistory = ({items}:CardHistoryArray) => {
  return (
   <>
   <div className='section-card-history'>
    <div className="timeline-container"    >
      {
         
        items.map((item,index)=>{
            return(
                    <div  key={index} >
  <div className="timeline-item">
      <div className="dot-start"></div>
    <div className="year-card">
     <img src={item.abstract} alt="image-abstract" />
      <span className="year-text">{item.year}</span>
    </div>
    <div className="content">
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
    </div>
    </div>
            )
        })
      }
  
  </div>

   </div>
   </>
 

    
  )
}

export default CardAndTitleHistory
