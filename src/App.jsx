import Bhakt,{Das} from './User.jsx'

function Bolradhe(){
  return (
    <div>
      <h1>Jap radhe radhe</h1>
      <Bhakt />
      <Das />
      <Karm />
      <button onClick={()=>alert(Capital("Hare Krishna"))}>Click Me!</button>
    </div>
  )
}
export default Bolradhe

// single page component
function Karm(){
  return(
    <h4>Karm hi dhram h</h4>
  )
}

// normal function
function Capital(word){
  return word
}

