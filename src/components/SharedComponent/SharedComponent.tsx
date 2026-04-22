import'./SharedComponent.css'
interface Props
{
    btn:string;
    title:string;
    description:string;
    size:string;
}

const SharedComponent = ({btn,title,description,size}:Props) => {
  return (
  <>
     <div className='shared-component'>
      <button>{btn}</button>
      <h3>{title}</h3>
      <p className={`${size}`}>{description}</p>
     </div>
    </>  
      
    
  )
}

export default SharedComponent
