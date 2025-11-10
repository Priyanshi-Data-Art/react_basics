import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Bolradhe from './App.jsx'
import Details,{Wrapper,Inputfield,Add} from './practice.jsx'
// import Practice from './practice.jsx'
import Skills,{Gender,City,Table,Reusecomponent} from './skills.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Bolradhe /> */}
    <Wrapper color="pink">
      <h1>Hello Everyone</h1>
    </Wrapper>
    
    <Skills />
    <Gender />
    <City />
    <Table />
    <Reusecomponent />
    {/* <Color/> */}
    
    <Details />
    <Inputfield />

    <Add />
    


  </StrictMode>,
)
