import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './Home'
import About from './About'
import Dashboard from './Dashboard'

  let router1=createBrowserRouter([
{
  path:'/' ,
  element:<Home/>,
  children:[
  {
  path: 'dashboard',
  element: <Dashboard/>
  }
  ]
},
{
  path:'/about',
  element:<About/>
}
])
const App = () => {
  return (
      <RouterProvider router={router1}> App </RouterProvider>
  )
}
export default App