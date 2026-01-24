import React from "react"

interface PersonDetailsType{
    Details:{

        FName:string,
        LName:string,
        Age:number

    }
}

 const PersonDeatils=(Props:PersonDetailsType)=>{

return(

    <>
    
    <div>First Name:{Props.Details.FName}</div>
    <div>Last Name:{Props.Details.LName}</div>
    <div>Age:{Props.Details.Age}</div>
    
    </>

);


}


export default PersonDeatils;