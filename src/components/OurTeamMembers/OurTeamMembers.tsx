import CarTeamMember from "../CarTeamMember/CarTeamMember"
import SharedComponent from "../SharedComponent/SharedComponent"
import './OurTeamMembers.css'


const OurTeamMembers = () => {
  return (
    <>
      <section>
        <div className="section-team-member">
            <SharedComponent 
            btn="Our Teachers With Experties"
            title="Our Team Members"
            description="At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning."
             size="medium-20"
            />
            <div>
                <CarTeamMember
            items={
                [
                    {
                        image:"assets/teacher1.png",
                        name:"Ms. Sarah Anderson",
                        icon:"assets/message.png",
                        title:"Qualification:Bachelor's Degree in Early Childhood Education",
                        description:"Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn."
                    },
                    {
                        image:"assets/teacher2.png",
                        name:"Mr. David Roberts",
                        icon:"assets/message.png",
                        title:"Qualification: Master's Degree in Elementary Education",
                        description:"With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically."
                    },
                    {
                        image:"assets/teacher3.png",
                        name:"Ms. Emily Hernandez",
                        icon:"assets/message.png",
                        title:"Qualification: Diploma in Child Psychology",
                        description:"Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students."
                    },
                    {
                        image:"assets/teacher4.png",
                        name:"Mr. Michael Turner",
                        icon:"assets/message.png",
                        title:"Qualification: Bachelor's Degree in Physical Education",
                        description:"Mr. Michael's passion for physical fitness and sports shines through in his energetic classes. He encourages students to stay active, promoting teamwork and a healthy lifestyle."
                    },
                    {
                        image:"assets/teacher5.png",
                        name:"Ms. Jessica Lee",
                        icon:"assets/message.png",
                        title:"Qualification: Master's Degree in Special Education",
                        description:"Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential."
                    },
                    {
                        image:"assets/teacher6.png",
                        name:"Mr. William Parker",
                        icon:"assets/message.png",
                        title:"Qualification: Bachelor's Degree in Fine Arts",
                        description:"Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students."
                    },
                ]
            }
            /> 
            </div>
        </div>
      </section>
    </>
  )
}

export default OurTeamMembers
