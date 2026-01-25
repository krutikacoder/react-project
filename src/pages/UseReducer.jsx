import { useReducer } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";


// reducer function
const reducer = (state, action) => {
  if (action.type === "INCREMENT") {
    return { count: state.count + 1 };
  }

  if (action.type === "DECREMENT") {
    return { count: state.count - 1 };
  }

  if (action.type === "RESET") {
    return { count: 0 };
  }

  return state;
};

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="page">
      <h3>useReducer</h3>

      <p>Count: {state.count}</p>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>

      <Explanation {...explanations.useReducer} />
    </div>
  );
};

export default UseReducer;
