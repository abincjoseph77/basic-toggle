import { useEffect, useState } from 'react'


import Navbar from './componets/nav/Navbar'

function App() {

  const current_theam = localStorage.getItem('current_theam')
  const [theam,SetThem]=useState(current_theam ? current_theam : 'light')

  useEffect(()=>{
    localStorage.setItem('current_theam',theam)
  },[theam])

  return (
    <div className={`continer ${theam}`}>
      <Navbar theam={theam} SetThem={SetThem}/>
    </div>
      
    
  )
}

export default App
