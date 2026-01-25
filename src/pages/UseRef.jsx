import { useRef, useState } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";


const UseRef = () => {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  const [name, setName] = useState("");

  renderCount.current += 1;

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="page">
      <h2>useRef Hook</h2>

      {/* --- Demo UI --- */}
      <input
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name"
      />

      <button onClick={focusInput}>
        Focus Input
      </button>

      <p>Component render count: {renderCount.current}</p>

      <Explanation {...explanations.useRef} />
        
    </div>
  );
};

export default UseRef;
