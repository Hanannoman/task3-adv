import './CarTeamMember.css';
interface TeamItemProps
{
    image:string;
    name:string;
    icon:string;
    title:string;
    description:string

}
interface TeamArray{
    items:TeamItemProps[]
}
const CarTeamMember = ({items}:TeamArray) => {
  return (
    <>
      <div className='section-card-team'>
        {
            items.map((item,index)=>{
                return(
                    <div key={index} className="card-team">
                       <div className='btnandimage'>
                         <div className='image-and-name'>
                            <img src={item.image} alt="imageteacher" />
                            <span>{item.name}</span>
                        </div>
                        <button><img src={item.icon} alt="icon" className='image-btn' /></button>
                       </div>
                         <div className='bottom-text-card'>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                         </div>
                    </div>
                )
            })
        }
      </div>
    </>
  )
}

export default CarTeamMember
