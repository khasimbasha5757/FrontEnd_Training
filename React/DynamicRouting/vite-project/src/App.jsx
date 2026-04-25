import React from 'react'
import Home from './Home'
import User from './User'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

let userrouter = createBrowserRouter([
    {
        path:'/',
        element:<Home/>
    },
    {
        path:'/user/:id',
        element:<User/>

    }
])
const App = () => {
  return (
    <RouterProvider router={userrouter}>
      App
    </RouterProvider>
  )
}

export default App