import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import List from './components/list'
import Form from './components/form'

function App() {
  const [count, setCount] = useState([])

   function fetchdata(){
          fetch("http://localhost:3000")
          .then((res)=>res.json())
          .then((data)=>setCount(data.products))
          .catch((error)=>console.error("Error fetching data:", error));
   }
   useEffect(()=>{
          fetchdata();
   },[])

  return (
    <>
         <div>
          <Form fetchdata={fetchdata}></Form>
            <List items={count}  fetchdata={fetchdata}/> 
         </div>
    </>
  )
}

export default App
