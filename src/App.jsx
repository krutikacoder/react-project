
import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Props from "./pages/Props.jsx";
import UseState from "./pages/UseState.jsx";
import UseEffect from "./pages/UseEffect.jsx";
import UseRef from "./pages/UseRef.jsx";
import UseContext from "./pages/UseContext.jsx";
import UseReducer from "./pages/UseReducer.jsx";
import CustomHook from "./pages/ CustomHook.jsx";
import UseMemo from "./pages/UseMemo.jsx";
import UseCallback from "./pages/UseCallback.jsx";
import FormHandling from "./pages/FormHandling.jsx";
import Virtualization from "./pages/Virtualization.jsx";
import AxiosExample from "./pages/AxiosExample.jsx";
import ReactQueryExample from "./pages/ReactQueryExample.jsx";

const App=()=> {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/props" replace />} />
        <Route path="/props" element={<Props name="Krutika" />} />
        <Route path="/usestate" element={<UseState />} />       
        <Route path="/useeffect" element={<UseEffect/>}/>
        <Route path="/useref" element={<UseRef />} />
        <Route path="/usecontext" element={<UseContext />} />
        <Route path="/usereducer" element={<UseReducer />} />
        <Route path="/customhook" element={<CustomHook />} />
        <Route path="/usememo" element={<UseMemo />} />
        <Route path="/usecallback" element={<UseCallback />} />  
        <Route path="/form" element={<FormHandling />} />    
        <Route path="/virtualization" element={<Virtualization />} /> 
        <Route path="/axios" element={<AxiosExample />} />
        <Route path="/reactquery" element={<ReactQueryExample />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
