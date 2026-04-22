
import'./SSnFooter.css';

const SSnFooter = () => {
    const linksfooter=[
        {
        title:"Home",
        link:[
            "Features","Our Testimonials","FAQ"
        ]
    },
        {
        title:"About Us",
        link:[
            "Our Mission","Our Vission","Awards and Recognitions","History","Teachers"
        ]
    },
        {
        title:"Academics",
        link:[
            
            "Special Features","Gallery"
        ]
    },
        {
        title:"Contact Us",
        link:[
          
            "Information","Gallery"
        ]
    }
]
  return (
<>
<div className='linksSection'>
    {
        linksfooter.map((item,index)=>{
            return(
                <div key={index} className='textList'>
                    <h4>{item.title}</h4>
                    <ul>
                        {item.link.map((sub,index)=>
                        {
                            return(
                                <div className='sublink'>
                                    <li key={index}>{sub}</li>
                                </div>
                            )
                        }
                            
                        )}
                    </ul>
                </div>
            )
        })
    }
</div>
</>
  )
}

export default SSnFooter;
