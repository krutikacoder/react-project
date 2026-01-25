import { useEffect, useState } from "react";
import axios from "axios";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

const AxiosExample = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // here we call the API
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        // here we store API data in state
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching data", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <h3>Axios – Simple API Example</h3>

      {loading && <p>Loading...</p>}

      {!loading &&
        users.map((user) => (
          <div key={user.id} style={{ marginBottom: "8px" }}>
            {user.name} – {user.email}
          </div>
        ))}
         <Explanation {...explanations.axios} />
    </div>
  );
};

export default AxiosExample;
