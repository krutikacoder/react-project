import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";


const UseContext = () => {
  const name = useContext(UserContext);

  return (
    <div className="page">
      <h3>useContext</h3>

      <p>Hello {name}</p>

      <Explanation {...explanations.useContext} />
    </div>
  );
};

export default UseContext;
