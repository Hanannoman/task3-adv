
import'./OurBenefits.css';
import SharedComponent from '../SharedComponent/SharedComponent';
import CardComponent from '../CardComponent/CardComponent';

const OurBenefits = () => {
  return (
 <>
 <section>
 <div className='benefitSection'>
    
 <SharedComponent  btn="Children Deserve Bright Future" title="Our Benefits" description="With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."
 size='medium-20'/>
    
       <CardComponent
       items={
        [ {
            image:'assets/graduation.png',
            title:"Holistic Learning Approach",
            description:"Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
           layout:'vertical'
        },
        {
            image:'assets/ExperiencedEducators.png',
            title:"Experienced Educators",
            description:"Our passionate and qualified teachers create a supportive and stimulating learning environment.",
             layout:'vertical'
        
          },
        {
            image:'assets/Nurturing.png',
            title:"Nurturing Environment",
            description:"We prioritize safety and provide a warm and caring atmosphere for every child.",
             layout:'vertical'
        },
        {
            image:'assets/play-1.png',
            title:"Play-Based Learning",
            description:"We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
             layout:'vertical'
        },
        {
            image:'assets/Individualized.png',
            title:"Individualized Attention",
            description:"Our small class sizes enable personalized attention, catering to each child's unique needs.",
             layout:'vertical'
        },
        {
            image:'assets/parent.png',
            title:"Parent Involvement",
            description:"We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
             layout:'vertical'
        },
        ]
       }
       isTop='istop'/>
        
       
  
  
 </div>
 </section>
 
 </>
  )
}

export default OurBenefits
