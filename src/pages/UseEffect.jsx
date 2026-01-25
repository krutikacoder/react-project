import { useEffect, useState } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";


function UseEffect() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    console.log("useEffect route opened or value changed");
  }, [value]);

  return (
    <div className="page">
      <h3>useEffect</h3>

      <p>Value: {value}</p>

      <button onClick={() => setValue(value + 1)}>
        Change
      </button>

    
       <Explanation {...explanations.useEffect} />
    </div>
  );
}

export default UseEffect;
