interface TeamsType{

    IPL:string[];

}

const Teams=(Props:TeamsType)=>{

return(

<>

{Props.IPL.map((t)=>

   <ul><li>{t}</li></ul>

)}

</>

);

}

export default Teams