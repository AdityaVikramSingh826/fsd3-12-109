// rfce
// rafce
import { useState } from "react";
// import React from 'react'

const MyButton = () => {
  // let click=0;
  const [count, setCount] = useState(0);

  function handleClick() {
    // alert("Button clicked");
    // click++;
    setCount(count + 1);

    console.log("Button clicked:", count);
  }
  return (
    <div>
      <p>Click on the button</p>
      <h2>Button Clicked :{count}</h2>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
};

export default MyButton;
