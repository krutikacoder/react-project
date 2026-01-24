import { useState } from "react";

const UserDetails=()=>{

    interface userType{
        name:string,
        email:string
    }


    const[user,setuser]=useState<userType | null>(null);

    const signIn=()=>{
        setuser({
            name:"krutika",
            email:"k@gmail.com"
        })
    }

    return(

        <>
        
        <button onClick={signIn}>Sign In</button>
        <div>{user?.name}</div>
        <div>{user?.email}</div>

        </>

    );
}

export default UserDetails;