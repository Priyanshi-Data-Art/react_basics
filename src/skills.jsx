import {useState} from 'react';
import {Usercomponent} from './User.jsx'
import { useEffect } from "react"
function Skills(){
    const [Skills,setSkills] = useState([]);
    const handleskills=(event)=>{
        console.log(event.target.value,event.target.checked)
        if(event.target.checked){
            setSkills([...Skills,event.target.value])
            console.log('skills',[...Skills])
        }
        else{
            setSkills(Skills.filter((item)=>item!=event.target.value))
        }
        
    }
    return(

        <>
       
        <h1>Handle DropDown</h1>
        <input type='checkbox' id='php' value= 'php' onChange = {handleskills}/>
        <label htmlFor="php">PHP</label>

        <input type='checkbox' id='js' value= 'js' onChange = {handleskills}/>
        <label htmlFor="js">JS</label>

        <input type='checkbox' id='python' value= 'python' onChange = {handleskills}/>
        <label htmlFor="python">Python</label>

        <h3>{Skills.toString()}</h3>

        </>
    )
}

export default Skills

export function Gender(){
    const [gender,setGender] = useState("Female")
    return(
        <>
        <input type='radio' id="male" onChange={(event)=>setGender(event.target.value)} checked={gender == 'Male'} value="Male" name="gender"/>
        <label htmlFor="male">Male</label>

        <input type='radio' id="female" onChange={(event)=>setGender(event.target.value)} checked={gender == 'Female'} value="Female" name="gender"/>
        <label htmlFor="female">Female</label>

        <h1>Selected Gender {gender}</h1>
        </>
    )
}

export function City(){
    const [city,setCity] = useState("Noida")

    {/* Case 1: It will render only one time
    useEffect(()=>{
            alert("Hello I will shown only one time")
},[]);
    // Case 2: It will render everytime, when city will change
    useEffect(()=>{
            alert("Hello I will render everytime, when city will change")
});
    // Case 3: It will shown only when city will change
    useEffect(()=>{
            alert("It will shown only when city will change")
},[city]);
    */}

    return(
        <>
        <select defaultValue={"Noida"} onChange={(event)=>setCity(event.target.value)}>
            <option value="Noida">Noida</option>
            <option value="Delhi">Delhi</option>
            <option value="Barsana">Barsana</option>
        </select>
        <h1>Selected city {city}</h1>
        </>
    )
}

// Looping in JSX
export function Table(){
    const userData = [
        {
            id:'1',
            name:"Priyanshi",
            age:'21'
        },
        {
            id:'2',
            name:"Riya",
            age:'20'
        },
        {
            id:'3',
            name:"Saurabh",
            age:'22'
        }
    ]
    return(
        <table border="1">
            <thead>
                <tr>
                    
                    <td>ID</td>
                    <td>Name</td>
                    <td>Age</td>
                    
                </tr>
            </thead>
            <tbody>
                {
                    userData.map((item)=>(
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}


export function Reusecomponent(){
    const userData = [
        {
            id:'1',
            name:"Priyanshi",
            age:'21'
        },
        {
            id:'2',
            name:"Riya",
            age:'20'
        },
        {
            id:'3',
            name:"Saurabh",
            age:'22'
        }
    ]
    return (
        <>
        {
            userData.map((item)=>(
                <Usercomponent user={item} />
            ))
        }
        </>
    )
}

export function Timeout({color}){
    const [count,setCount]=useState(0)

    useEffect(()=>{
        setInterval(()=>{
            setCount(new Date().toLocaleTimeString())
        },1000)
    },[])

    return(
            <>
            <h1 style={color={color}}>Count:- {count}</h1>
            </>
    )
}