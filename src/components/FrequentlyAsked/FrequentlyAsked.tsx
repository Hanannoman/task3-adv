
import { useState } from 'react';
import AskedQuestionButton from '../AskedQuestionButton/AskedQuestionButton';
import SharedComponent from '../SharedComponent/SharedComponent';
import './FrequentlyAsked.css';


const FrequentlyAsked = () => {
  const[firstCardValue,setFirsCardValue]=useState<number|null>(0);

  const cards=[
        {
        question:"What are the school hours at Little Learners Academy?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"Is there a uniform policy for students?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"What extracurricular activities are available for students?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"What extracurricular activities are available for students?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"How do you handle food allergies and dietary restrictions?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"What is the teacher-to-student ratio at Little Learners Academy?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"How do you handle discipline and behavior management?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },
    {
        question:"How do I apply for admission to Little Learners Academy?",
        answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
       
    },]
    function changes(index:number){
      if(firstCardValue===index){
        setFirsCardValue(null)
      }
      else{
        setFirsCardValue(index)
      }
    }

  return (
  <>
  <section>
    <div className='askedSection'>
    <SharedComponent
            btn="Solutions For The Doubts"
            title="Frequently Asked Questions"
            description="Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education."
             size="medium-20"
          />    <div className='cardsQusetionAnswer'>
      <div className='cardsQusetionAnswer'>
  {/* العمود الأول */}
  <div className="faq-column">
    {cards.slice(0, 4).map((card, index) => (
      <AskedQuestionButton
        key={index}
        question={card.question}
        answer={card.answer}
        isOpen={firstCardValue === index}
        changeState={() => changes(index)}
      />
    ))}
  </div>

  {/* العمود الثاني */}
  <div className="faq-column">
    {cards.slice(4, 8).map((card, index) => (
      <AskedQuestionButton
        key={index + 4}
        question={card.question}
        answer={card.answer}
        isOpen={firstCardValue === index + 4}
        changeState={() => changes(index + 4)}
      />
    ))}
  </div>
</div>
  
</div>
    </div>
            

  </section>
  </>

  )
}

export default FrequentlyAsked
