import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) => ({
    marginRight: "15px",
    textDecoration: "none",
    color: isActive ? "blue" : "black",
    fontWeight: isActive ? "bold" : "normal",
    borderBottom: isActive ? "2px solid blue" : "none",
  });

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <NavLink to="/props" style={linkStyle}>Props</NavLink>
      <NavLink to="/usestate" style={linkStyle}>useState</NavLink>
      <NavLink to="/useeffect" style={linkStyle}>useEffect</NavLink>
      <NavLink to="/useref" style={linkStyle}>useRef</NavLink>
      <NavLink to="/usecontext" style={linkStyle}>useContext</NavLink>
      <NavLink to="/usereducer" style={linkStyle}>useReducer</NavLink>
      <NavLink to="/customhook" style={linkStyle}>customHook</NavLink>
      <NavLink to="/usememo" style={linkStyle}>useMemo</NavLink>
      <NavLink to="/usecallback" style={linkStyle}>useCallback</NavLink>
      <NavLink to="/form" style={linkStyle}>FormHandling</NavLink>
      <NavLink to="/virtualization" style={linkStyle}>Virtualization</NavLink>
      <NavLink to="/axios" style={linkStyle}>Axios</NavLink>
      <NavLink to="/reactquery" style={linkStyle}>ReactQuery</NavLink>
    </div>
  );
};

export default Navbar;
