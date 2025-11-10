import { useEffect } from "react"

// multipage component
function Bhakt(){
    return (
        <h1>I am Bhakt! bolo Radhe Radhe</h1>
    )
}
export default Bhakt

export function Das(){
    return (
        <h2>Pabhu ka das</h2>
    )
}

export function Usercomponent({user}){
    
    return(

       // why double curly bracket
        <div style={{border:'solid 2px black',borderRadius: '15px',padding:'5px',margin:'8px'}}>
        <h3>ID:- <span style={{color:'green'}}>{user.id}</span></h3>
        <h3>Name:-<span style={{color:'green'}}>{user.name}</span></h3>
        <h3>Age:-<span style={{color:'green'}}>{user.age}</span></h3>
        </div>
    )
}




