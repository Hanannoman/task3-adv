import './CardComponent.css';
interface CardItems {
  image: string;
  title: string;
  description: string;
  layout: 'horizontal' | 'vertical'|'other';
}
interface CardProps {
  items: CardItems[];
  isTop: 'istop' | 'isside';
}
const CardComponent = ({ items, isTop }: CardProps) => {
  return (
    <>

      <div className={`${isTop}`}>
        {
          items.map((item, index) => {
            return (
              <div key={index} className={` card-item ${item.layout}`}>
                
                <div className="titleandimage" >
                  
                  <h3>{item.title}</h3>
                  <div className='image-vertical'><img src={item.image} alt="cardimage" /></div>
                </div>
                <p>{item.description}</p>
              </div>
            )
          })
        }
      </div>
    </>
  )
}

export default CardComponent
