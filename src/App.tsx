import React from "react"
import Home from "./Home"
import PersonDeatils from "./PersonDetails"
import Teams from "./Teams"
import SignIn from "./SignIn"
import UserDetails from "./UserDetails"
function App() {
  
  const Details={
     FName:"Krutika",
     LName:"Naktode",
     Age:20

  }

  const IPL=["RCB","CSK","MI"];

  return (
    <>
      <Home name="krutika" age={20} profe={true}/>
      <PersonDeatils Details={Details}/>
      <Teams IPL={IPL}/>
      <SignIn/>
      <UserDetails/>
       
    </>
  )
}

export default App
