import { useState } from "react";


const SignIn=()=>{

    const [sign,setSign]=useState(false)

    const signIn=()=>{

        setSign(true);

    }


    const signOut=()=>{

        setSign(false);

    }


    return(


        <>
        <button onClick={signIn}>Sign In</button>
         <button onClick={signOut}>Sign Out</button>
         {sign ? <p>sign in</p> : <p>sign out</p>}
        
        </>

    );


}

export default SignIn;