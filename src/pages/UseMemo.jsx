import { useMemo, useState } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

function UseMemo() {
  const [num, setNum] = useState(1);

  const result = useMemo(() => {
    console.log("Heavy calculation running");
    return num * 10;
  }, [num]);

  return (
    <div className="page">
      <h3>useMemo</h3>

      <p>Number: {num}</p>
      <p>Result: {result}</p>

      <button onClick={() => setNum(num + 1)}>
        Increase
      </button>

    
      <Explanation {...explanations.useMemo} />
    </div>
  );
}

export default UseMemo;
