import'./CardNavigate.css'
 
    const cards=[
          {
        title:"About Us",
        description:"Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
        btn:"Learn More ",
        icon:'assets/forward.png'
        },
       {
        title:"Academics",
        description:"Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
        btn:"Learn More ",
        icon:"assets/forward.png"
    },
    
       {
        title:"Student Life",
        description:"Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.",
        btn:"Learn More ",
        icon:"assets/forward.png"
    },
    
       {
        title:"Admissions",
        description:"Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
        btn:"Learn More ",
        icon:'assets/forward.png'
    }
    
    ]
const CardNavigate = () => {
    
    
  return (
    <>
    <div className='navigateCardsSection'>
        {
            cards.map((card,index)=>{
                return(
                    <div key={index} className='card-navigate'>
                        <h3>{card.title}</h3>
                        <div className="cardDevid">
    <span className="circle"></span>
    <div className="dashed-line">
      
        {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="dash-item"></span>
        ))}
    </div>
    <span className="circle"></span>
</div>
                    
                        <p>{card.description}</p>
                        <button>{card.btn}{card.icon}</button>
                    </div>
                )
            })
        }
        </div></>
  )
}

export default CardNavigate
