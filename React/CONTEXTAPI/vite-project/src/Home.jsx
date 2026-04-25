import React,{useContext} from 'react'
import { ThemeContext } from './ThemeContext'

const Home = () => {
    let {theme}=useContext(ThemeContext)
  return (
    <div>
        <h1 className='bg-red-200 font-bold '>Home Page</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus facilis, iusto facere, eaque cumque cupiditate quaerat veniam, ex deserunt molestias in repudiandae nihil ad unde impedit quas dolorum eligendi id.</p>
        <p>Theme:{theme}</p>
    </div>
  )
}

export default Home