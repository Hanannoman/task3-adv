 import { useState,  } from 'react'
 import'./NavBar.css';
import { NavLink } from 'react-router-dom';

 interface NavItem{
content:string;
path:string
}
 interface Nav{
  logo:string;
  items:NavItem[];
  image:string;
  bars:string;
 
 }
const NavBar = ({logo,items,image,bars}:Nav) => {
  const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
   return (
     <>
     <div className='navandtop'>
       <div className='image-top' >
        <img src={image} alt="Admission is Open, Grab your seat now"   className='imageHeader'/>
        <p>Admission is Open, Grab your seat now <img src='assets/forward.png' className='forward-nav'/></p>
         </div>

     <nav className='navbar'>
         <div className='image-nav'><img src={logo} alt="Little Learners" /></div>
         <button className="menu-toggle" onClick={toggleMenu}>
          <img src={bars} alt="" className={isOpen?"none":""}  />
          {!isOpen ? '' : '✕'} 
            </button>
            <ul className={`listNav ${isOpen ? 'open' : ''}`}>
                {items.map((item,index)=>{
                    return(
                    <li key={index} className='liNav'><NavLink to={item.path}  className={({isActive})=> isActive?"active":"no-active"}>{item.content}</NavLink></li>
                )})}
                 </ul>
                 </nav>
     </div>
     </>
   )
 }
 
 export default NavBar
 