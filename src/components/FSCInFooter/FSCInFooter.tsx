import'./FSCInFooter.css';

interface FSCProps{
    image:string;
    description:string
}
const FSCInFooter = ({image,description}:FSCProps) => {
    const imagebutton=[  
        {
        image:"assets/email.png",
        text:"hello@littlelearners.com"
    },
        {
        image:"assets/phone.png",
        text:"+91 91813 23 2309"
    },
        {
        image:"assets/location.png",
        text:"Somewhere in the World"
    },

]
  return (
    <>
    <div className='fscsection'>
        <img src={image} alt="image" className='imageFsc' />
        <p className='paragraphFsc'>{description}</p>
        <div  className="btnfooter">
        {
            imagebutton.map((item,index)=>{
                return(
                    <div key={index} className='imagetext'>
                         <img src={item.image} alt="image" />
                         <p> {item.text}</p>

                    </div>
                  
                )
            })
        }
</div>
        </div>
        </>
  )
}

export default FSCInFooter;
