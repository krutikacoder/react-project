import React from "react";


 interface PropType{
        name:string,
        age:number,
        profe:boolean
    }

const Home=(Props:PropType)=>{

   

return(
<>
<h1 style={{textAlign: "center"}}>Hi {Props.name} </h1>
<p>age is: {Props.age}</p>
{Props.profe ? <p>cute</p> : <p>not cute</p>}

</>
);

}

export default Home;