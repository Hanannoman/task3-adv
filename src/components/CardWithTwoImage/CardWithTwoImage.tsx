import './CardWithTwoImage.css'

interface PropsCardItem{
    image:string;
    title:string;
    description:string;
    photo:string;
  
}
interface CardArray{
    items:PropsCardItem[];
      shapstyle:string;

}
const CardWithTwoImage = ({items,shapstyle}:CardArray) => {
  return (
    <>
      <div className='section-cards-two-image'>
        {items.map((item,index)=>{
            return(
             <div key={index} className='card-two-image'>
        <div className={`${shapstyle}`}><img src={item.photo} alt="shape" /></div>
        <img src={item.image} alt="image" className='top-image' />
        <div className='title-paragraph'>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
        </div>
      </div>
            )
        })}
      </div>
    </>
  )
}

export default CardWithTwoImage
