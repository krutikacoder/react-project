import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

const fetchUsers = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users"
  );
  return response.data;
};

const ReactQueryExample = () => {
  const { data: users, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers
  });

  return (
    <div className="page">
      <h3>React Query – API Example</h3>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading data</p>}

      {users &&
        users.map((user) => (
          <div key={user.id} style={{ marginBottom: "8px" }}>
            {user.name} – {user.email}
          </div>
        ))}

      <Explanation {...explanations.reactQuery} />
    </div>
  );
};

export default ReactQueryExample;
