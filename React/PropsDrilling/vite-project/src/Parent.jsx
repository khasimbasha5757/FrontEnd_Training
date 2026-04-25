import React from 'react'
import Child from './Child';

const Parent = ({name}) => {
    // console.log(prop);
    console.log(name);
  return (
    <div>
        <h1>Parent component</h1>
        <Child name={name}/>
    </div>
  )
}
export default Parent