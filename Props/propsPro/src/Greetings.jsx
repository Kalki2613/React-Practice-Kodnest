import React from 'react'

export default function Greetings(props) {
  return (
    <div>
       <h3>Hello {props.name}, your age is {props.age}</h3>
    </div>
  );
}
