import { useState, useCallback, memo } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

// Child component wrapped with React.memo
const Child = memo(({ onClick }) => {
  console.log("👶 Child component rendered");

  return (
    <div>
      <button
        style={{ marginRight: "15px", padding: "8px 16px" }}
        onClick={onClick}
      >
        Increment from Child
      </button>
    </div>
  );
});

const UseCallback = () => {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  // Function is memoized using useCallback
  const increment = useCallback(() => {
    console.log("run only child render");
    setCount(prev => prev + 1);
  }, []);

  return (
    <div className="page">
      <h2>useCallback</h2>

      <p className="value">Count: {count}</p>

      <Child onClick={increment} />

      <button style={{ padding: "8px 16px" }} onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>

      <p>Theme: {dark ? "Dark" : "Light"}</p>

      
       <Explanation {...explanations.useCallback} />
    </div>
  );
};

export default UseCallback;
