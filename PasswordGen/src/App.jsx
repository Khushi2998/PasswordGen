import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [num, setnum] = useState(false)
  const [char,setchar] = useState(false)
  const [pass, setpass] = useState("")

  const passRef = useRef(null)

  const PassGen = useCallback(() =>{
    let pa = ""
    let str = 
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (num) str += "0123456789"
    if (char) str += "!@#$%&*"

    for(let i=1; i<= length; i++) {
      let character = Math.floor(Math.random() * str.length + 1)
      pa += str.charAt(character)
    }

    setpass(pa)
  }, [length,num,char,setpass])

  const copyPasswordToClipboard = useCallback(() => {
    passRef.current?.select()
    passRef.current?.setSelectionRange(0,4)
    window.navigator.clipboard.writeText(pass)
  }, [pass] )

  useEffect(() =>{
    PassGen()
  },[length, num, char, PassGen])
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800">
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input 
          type="text" 
          value={pass}
          className='outline-none w-full py-1 px-3 text-black bg-white placeholder-gray-500'
          placeholder='password'
          readOnly
          ref={passRef}
          />
          <button onClick={copyPasswordToClipboard} 
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
           <div className='flex items-center gap-x-1'>
            <input
            type="range"
            min={8}
            max={50}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setlength(e.target.value)}}
            />
            <label>Length: {length}</label>
           </div>
           <div className="flex items-center gap-x-1">
           <input
           type="checkbox"
           defaultChecked={num}
           id="numberInput"
           onChange={()=>{
            setnum((prev) => !prev);
           }}
          />
          <label htmlFor="numberInput">Numbers</label>
           </div>

           <div className="flex items-center gap-x-1">
           <input
           type="checkbox"
           defaultChecked={char}
           id="characterInput"
           onChange={()=>{
            setchar((prev) => !prev);
           }}
          />
          <label htmlFor="characterInput">Characters</label>
           </div>

        </div>
      </div>
    </>
  )
}

export default App
