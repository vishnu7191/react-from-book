// import React from 'react'
// import Home from './Home'
// import About from './About'
// import Contact from './Contact'

// import styles from './styles.module.css'
// import { NavLink } from 'react-router-dom'

// const NavigationBar = () => {
//   return (
//     <div className={styles.nav}>
//         <div  className={styles.nav_content}>
//           <NavLink to={'/home'}>Home</NavLink>
//           <NavLink to={'/about'}>About</NavLink>
//           <NavLink to={'/contact'}>Contact</NavLink>
//         </div>
      
//     </div>
//   )
// }

// export default NavigationBar


import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const NavigationBar = () => {
  return (
    <nav className={styles.nav}>
      <NavLink
        to="/home"
        className={({ isActive }) => (isActive ? styles.active : "")}
      >
        Home
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) => (isActive ? styles.active : "")}
      >
        About
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) => (isActive ? styles.active : "")}
      >
        Contact
      </NavLink>
    </nav>
  );
};

export default NavigationBar;


