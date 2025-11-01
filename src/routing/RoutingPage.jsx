import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import NavigationBar from './NavigationBar'

// const RoutingPage = () => {
//   return (
//     <div>
//         <BrowserRouter>
        
//       <NavigationBar />
//             <Routes>
//                     <Route path='/' element={<Navigate to={'/home'} replace />} />
//                     <Route element={<Home/>} path='/home'></Route>
//                     <Route element={<About/>} path='/about'></Route>
//                     <Route element={<Contact/>} path='/contact' ></Route>

//             </Routes>
          
//         </BrowserRouter>


//     </div>
//   )
// }

// export default RoutingPage



// import React from 'react'

const RoutingPage = () => {
  return (
    <BrowserRouter>
      {/* Navigation bar always visible */}
      <NavigationBar />

      {/* Page content changes based on route */}
      <Routes>
        {/* Default route — redirects to /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default RoutingPage