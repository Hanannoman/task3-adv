import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar/NavBar"
import Footer from "../components/Footer/Footer"


const Root = () => {
  return (
    <div>
         <NavBar logo="/assets/Logo.png" 
    image="/assets/header.png"
    bars="assets/bars.png"
    items={[
      {
        content:"Home",
        path:"/"
      },
      {
        content:"About Us",
        path:"/about"
      },
      {
        content:"Academic",
        path:"/academic"
      },
      {
        content:"Admmisions",
        path:"/admission"
      },
      {
        content:"Student Life",
        path:"/student"
      },
      {
        content:"Contact",
        path:"/contact"
      },
    ]} />
      <Outlet/>
       <Footer  paragraph='Copyright © [2023] Little Learners Academy. All rights reserved.'/>
    </div>
  )
}

export default Root
