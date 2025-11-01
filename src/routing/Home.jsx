// import React from 'react'
// import { Link } from 'react-router-dom'
// import styles from './styles.module.css'
// const Home = () => {
//   return (
//     <div className={styles.home}>
//         This is Home Page
//     </div>
//   )
// }

// export default Home

import React from "react";

const Home = () => {
  return (
    <div style={{ padding: "20px" , backgroundColor:'red'}}>
      <h2>Welcome to the Home Page</h2>
      <p>This is the default page shown when the app loads.</p>
    </div>
  );
};

export default Home;
