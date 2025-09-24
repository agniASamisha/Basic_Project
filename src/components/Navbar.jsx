import React, {useState} from 'react'
import { FaTrash, FaMoon, FaBars, FaTimes, FaRegSun } from "react-icons/fa";
import { NavLink } from 'react-router-dom'
import './Navbar.css'


const Navbar = ({theme, setTheme}) => {
     const toggle_mode = ()=>{
        theme == 'light' ? setTheme('dark') : setTheme('light')
    }

    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen(!menuOpen);

    const handleLinkClick = () => setMenuOpen(false);
 
  return (
    <div className='navbar'>
         <div className={`logo ${theme}`}>
        {theme === 'light' ? (
           <p className={`${theme}`}> &lt; / &gt; Developer </p> 
        ) : (
           <p> &lt; / &gt; Developer </p> 
        )}
      </div>
       <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>
         <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            <li><NavLink to='/' onClick={handleLinkClick}>Home</NavLink></li>
        <li><NavLink to='/form_validation' onClick={handleLinkClick}>Form Validation</NavLink></li>
        <li><NavLink to='/todo' onClick={handleLinkClick}>Todo</NavLink></li>
        <li><NavLink to='/quiz' onClick={handleLinkClick}>Quiz</NavLink></li>
        </ul>

        <div className='icons' onClick={toggle_mode}>
        {theme === 'light'
          ? <FaMoon size={24} />
          : <FaRegSun size={24} />
        }
      </div>
     
    </div>
  )
}

export default Navbar
