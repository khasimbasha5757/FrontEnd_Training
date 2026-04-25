import React from 'react'
import Parent from './Parent'
const App = () => {
    let userName='Khasim'
  return (
    <div>
    <h1>App component</h1>
    <Parent name={userName}/>

    </div>
)
}

export default App