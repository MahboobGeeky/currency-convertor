import { useState } from 'react'
import './App.css'
import Inputbox from './components/Inputbox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className=''>
        <Inputbox/>
      </div>
    
    </>
  )
}

export default App
