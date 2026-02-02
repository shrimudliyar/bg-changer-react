import { useState } from 'react';

function App() {
  const [color, setColor] = useState("#36454F")

  return (
   <div className="w-full h-screen duration-200"
   style={{backgroundColor : color}}
   >
    <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
      <div className='flex flex-wrap justify-center gap-3 shadow-xl bg-white rounded-3xl px-4 py-3'>
        <button 
        onClick={() => setColor('red')}
        className='outline-none px-4 py-1 rounded-full text-stone-100 shadow-2xl cursor-pointer'
        style={{backgroundColor:"red"}}
        >RED</button>
        <button 
        onClick={() => setColor('green')}
        className='outline-none px-4 py-1 rounded-full text-stone-100 shadow-2xl cursor-pointer'
        style={{backgroundColor:"green"}}
        >GREEN</button>
        <button 
        onClick={() => setColor('blue')}
        className='outline-none px-4 py-1 rounded-full text-stone-100 shadow-2xl cursor-pointer'
        style={{backgroundColor:"blue"}}
        >BLUE</button>
        <button 
        onClick={() => setColor('orange')}
        className='outline-none px-4 py-1 rounded-full text-stone-100 shadow-2xl cursor-pointer'
        style={{backgroundColor:"orange"}}
        >ORANGE</button>
        <button 
        onClick={() => setColor('#800080')}
        className='outline-none px-4 py-1 rounded-full text-stone-100 shadow-2xl cursor-pointer'
        style={{backgroundColor:"#800080"}}
        >PURPLE</button>
        <button 
        onClick={() => setColor('#800020')}
        className='outline-none px-4 py-1 rounded-full text-stone-100 shadow-2xl cursor-pointer'
        style={{backgroundColor:"#800020"}}
        >BURGUNDY</button>
      </div>  
    </div>
   </div>
  )
}

export default App
