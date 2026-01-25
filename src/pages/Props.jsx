import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

function Props({ name }) {
  return (
    <div className="page">
      <h3>Props</h3>
      <p>Hello {name}</p>

       <Explanation {...explanations.props} />
    </div>
  );
}

export default Props;
