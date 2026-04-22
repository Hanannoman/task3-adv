import'./AskedQuestionButton.css'

interface Props{
  question:string;
  answer:string;
isOpen:boolean;
changeState:()=>void;
}

const AskedQuestionButton = ({question,answer,isOpen,changeState}:Props) => {
  return (
   <>
   <div className={`quesansSection  ${isOpen?'withborder':""}`}>
    <div className='titandparagraph'>
      <h3 >{question}</h3>
    {
      isOpen &&(
          <p>{answer}</p>
      )
    }
     </div>
     <button onClick={changeState}>{isOpen?<img src="assets/close.png"/>:<img src="assets/open.png"/>}</button>
      </div>
   </>
  )
}

export default AskedQuestionButton
