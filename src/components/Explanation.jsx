
const Explanation = ({ title, points }) => {
  return (
    <div className="explain-box">
      <h3>{title}</h3>

      <ul>
        {points.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Explanation;
