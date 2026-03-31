import React from 'react'
import {useState} from 'react'

function ToggleButton() {
    const [isDark, setIsDark] = useState(false)

  const themeChange = () => {
    setIsDark(!isDark)
  }
   
  return (
    <label className='relative  inline-flex items-center'>
        <input type='checkbox'  className="sr-only peer" checked = {isDark} onChange={themeChange}></input>
        {/*Fake element toggle*/}
        <div className="w-10 h-6 bg-gray-600 rounded-3xl  after:content-[''] peer-checked:after:translate-x-full  after:absolute after:w-4  after:h-4 after:top-2 after:left-[2px] after:bg-white  after:rounded-full 
        after:peer-checked:bg-blue-700 
        "></div>
        <span className="ml-3 text-[20px] text-black dark:text-white">Toggle Theme</span>
    </label>
  )
}

export default ToggleButton