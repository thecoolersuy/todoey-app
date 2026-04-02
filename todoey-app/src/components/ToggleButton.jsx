import React from 'react'
import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { darkTheme,lightTheme } from '../features/themeSlice'

function ToggleButton() {
    
 const dispatch = useDispatch()
 const themeMode = useSelector((state)=> state.theme.themeMode)
  
 const themeChange =()=>{
  if(themeMode == "dark"){
    dispatch(lightTheme())
  }else{
    dispatch(darkTheme())
  }
 }
   
  return (
    <label className='relative  inline-flex items-center'>
        <input type='checkbox'  className="sr-only peer" checked = {themeMode === "dark"} onChange={themeChange}></input>
        
        <div className=" w-10 h-6 rounded-3xl
                       after:content-[''] 
                       after:absolute after:w-[17px] after:h-[17px] 
                       after:top-[6px] after:left-1 
                       after:rounded-full 
                       after:transition-all

                       bg-[#1e1e20] dark:bg-blue-600
                       after:bg-white dark:after:bg-white
                       peer-checked:after:translate-x-full
        "></div>
        <span className="ml-3 text-[20px] text-black dark:text-white font-bold" >{themeMode == "dark" ? "Switch to Light mode": "Switch to Dark mode"}</span>
    </label>
  )
}

export default ToggleButton