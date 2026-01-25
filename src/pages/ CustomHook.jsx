import useCounter from "../hooks/useCounter";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

const CustomHook = () => {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div className="page">
      <h3>Custom Hook</h3>

      <p>Count: {count}</p>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

      <Explanation {...explanations.customHook} />
    </div>
  );
};

export default CustomHook;
