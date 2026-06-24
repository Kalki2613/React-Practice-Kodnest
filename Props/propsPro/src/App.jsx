import React from 'react'
import Greetings from './Greetings';

export default function App() {
   let name = "Kalki";
   let age = 24;
  return (
    <div>
      <h1>Welcome to the REACT PROPS :</h1>
      <Greetings name={name} age={age}/>
    </div>
  )
}
