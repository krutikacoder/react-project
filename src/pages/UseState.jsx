import { useState } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

const UseState = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <h3>useState</h3>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>

      
       <Explanation {...explanations.useState} />
        
    </div>
  );
};

export default UseState;
