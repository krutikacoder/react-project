import { useState } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

const FormHandling = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // here we update form state
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh
    console.log("Form Data:", formData);
    alert(`Name: ${formData.name}, Email: ${formData.email}`);
  };

  return (
    <div className="page">
      <h3>Form Handling</h3>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <button style={{ marginTop: "10px" }} type="submit">
          Submit
        </button>
      </form>

      <Explanation {...explanations.formHandling} />
    </div>
  );
};

export default FormHandling;
