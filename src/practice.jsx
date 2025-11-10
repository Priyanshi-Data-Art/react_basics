// function Practice(){
//     const username = "Priya"
//     const userage = 21
//     const userObj={
//         name:username,
//         age:userage
//     }
//     const weather = "rainy"
//     function condition(){
//         if (weather == 'rainy'){
//             return(<p>We'll play later</p>)
//         }
//         else if ( weather == 'sunny'){
//             return(<p>Let's Play</p>)
//         }
//         else{
//             return(<p>good</p>)
//         }
//     }
//     return(
//         <>
//             <h1>Name</h1>
//             <img 
//             src ="public/vite.svg"
//             alt="img"
//             class="photo"/>
//             <ul>
//                 <li>Content</li>
//                 <li>Content</li>
//                 <li>Content</li>
//             </ul>
//             <button onClick={callfun}>Click me</button>
//             <p>{userObj.name}</p>
//             <h4>{condition()}</h4>
//         </>
//     )
// }

// function callfun(){
//     alert("Function called")
// }
// export default Practice

// -------------------------------------------------------------------------------------

{/* State Practice


function Statefun(){
    const newfruits = "berry";
    const [fruit,setFruit] = useState("Apple");

    const handlefruit=()=>{
        setFruit(newfruits)
    }
    return (
        <>
        <h1>State Practice</h1>
        <h1>{fruit}</h1>
        <button onClick={handlefruit} >Click me</button>
        </>
    )
}
export default Statefun */}

// --------------------------------------------------------------------------------------------
{/* state practice - counter practice
import { useState } from "react";
function Counter(){
    const [count,setCount] = useState(0);
    const [rcount,setRcount] = useState(10);
    return (    
<>
<h1>Current Count {count}</h1>
<button onClick={()=>setCount(count+1)}>Increament Counter</button>
<h1>Current Count {rcount}</h1>
<button onClick={()=>setRcount(rcount-1)}>Decreament Counter</button>
</>
    )
}

// export default Counter*/}

{/* Toggle (Hide & Show)
import { useState } from "react";
function Toggle(){
    const [display,setDisplay] = useState(true)
    return (
        <div>
        <h1>Toggle in React</h1>
        <button onClick={()=> setDisplay(!display)}>Click Me</button>

        {
            display?<h3>Priyanshi</h3>:null
     
        }
        </div>
    )

}
export default Toggle*/}

{/* Multiple Condition in toggle
import { useState } from "react";
function Multiple_toggles(){
    const [weather,setWeather] = useState("sunny")
    const [count,setcount] = useState(0)
    const weatherdict = {
        0:"sunny",
        1:"rainy",
        2:"spring"
    }

    const handletoggles=()=>{
        const newcount=(count+1)%4;
        setcount(newcount);
        setWeather(weatherdict[newcount]);
    }
    return (
        <>
        <h1>Toggle with Multiple Condition</h1>
        <button onClick={handletoggles}>Click Me</button>
        {
            weather=="sunny"?<h1>Current Value is sunny</h1>
            :weather=="rainy"?<h1>Current Value is rainy</h1>
            :weather=="spring"?<h1>Current Value is spring</h1>
            :<h1>No Update about Current Weather</h1>
        }
        </>
    )
}
export default Multiple_toggles*/}

// Props -> work like properties
// variable
// function Detail({name,age}){
//     return (
//         <>
//         <h3>Name={name}</h3>
//         <h3>Age={age}</h3>
//         </>
//     )
// }
// export default Detail

// object
// let person = {
//     name:"Priyanshi",
//     age:"22"
// }
// function Detail(person){
//     return (
//         <>
//         <h3>Name={person.name}</h3>
//         <h3>Age={person.age}</h3>
//         </>
//     )
// }
// export default Detail
import Updatedetails from './new_details.jsx'


function Detail(){
    let personDetail = ["priyanshi",22]
    return (
        <Updatedetails names={personDetail} />
    )
}
export default Detail

export function Wrapper({children,color}){
    return(
        <div style={{color:color, border:'solid black'}}>
            {children}
        </div>
    )
}
import { useState } from 'react';
export function Inputfield(){
    const [Val,setVal]=useState("")
    return(
        <>
        <input type='text' value={Val} onChange={(event)=>setVal(event.target.value)} placeholder='Enter some content'/>
        <h1>{Val}</h1>
        <button onClick={()=>setVal("")}>Clear</button>
        </>
    )
}


{/*import {Timeout} from './skills.jsx'

export function Color()
{
    const [color,setColor]=useState("blue");
return (
    <>
    <select defaultValue={'blue'} onChange={(event)=>setColor(event.target.value)}>
        <option value="blue">Blue</option>
        <option value="yellow">Yellow</option>
        <option value="red">Red</option>
        <option value="orange">Orange</option>
        <option value="green">Green</option>
    </select>
    <Timeout color= {color}/>
    </>
)
}*/}



// get input
export function Add(){
    const [Task,setTask] = useState("")
    const [Tasks,setTasks] = useState([])
    function add_task(){
        setTasks([...Tasks,Task]);
        setTask("");
    }
    return(
        <>
        <hr></hr>
        <input type="text" value={Task} name='task' onChange={(event)=>setTask(event.target.value)}/>
        <h1>{Task}</h1>
        <button type="submit" onClick={add_task}>Add_Task</button>
        <h1>List of Tasks:- 
            {Tasks.map((item,index)=><li key={index}>{index} {item}</li>)}</h1>
        <button type="submit" onClick={()=>setTasks([])}>Clear</button>
        </>
    )
}



