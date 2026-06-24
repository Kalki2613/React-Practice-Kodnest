import React, { useEffect, useState} from 'react'
import Greeting from './Greeting';

export default function App() {
    // let name = "Vaisu";
     
    const[name, setName] = useState("Vaisu");
    const[color, setColor] = useState("Red");
    const [count, setCount] = useState(0);
    useEffect(() => {
      setTimeout(() => {
        setCount((count) => count + 1);
      }, 1000)
    });

    return (
    <div>
      <Greeting name = {name}/>
      <button onClick={() => setName("Kalki")}>Click for name Change</button>
      
      <h2>My fav color is {color}</h2>
      <button onClick = {() => setColor("Black")} >Reavel color</button>

      <h2>The count is {count}!</h2>
      <button onClick = {() => setCount(count++)}></button>
      <h1>The time start now {count} !</h1>
    
    </div>
  )
}
