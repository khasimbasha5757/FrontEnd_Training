// import React from 'react'
// import { NavLink,Link, Route, Routes } from 'react-router'
// import Home from './Home'
// import About from './About'
// import Contact from './Contact'
// import PageNotFound from './PageNotFound'

// const App = () => {
//   return (
//     <div>
//         <NavLink to='/'>Home | </NavLink>
//         <NavLink to='/about'>About | </NavLink>
//         <NavLink to='/contact'>Contact</NavLink>
        
//       <Routes>
//         <Route path='/' element=<Home/> />
//         <Route path='/about' element=<About/> />
//         <Route path='/contact' element=<Contact/> />
//         <Route path='*' element=<PageNotFound/> />
//       </Routes>
//     </div>
//   )
// }

// export default App

import React from 'react';
import { Route, Routes } from "react-router";
import Dashboard from "./nestedFolders/Dashboard";
import Profile from "./nestedFolders/Profile";
import Setting from "./nestedFolders/Setting";
import Home from "./nestedFolders/Home";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />

    <Route path='/dashboard' element={<Dashboard />}>
    <Route path='profile' element={<Profile />} />
    <Route path='setting' element={<Setting />} />
    </Route>

      </Routes>
    </div>
  );
};

export default App;




