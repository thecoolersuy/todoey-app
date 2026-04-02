import React from 'react'
import TodoList from './TodoList'
import { TodoProvider } from '../context/TodoContext'
import { useTodo } from '../context/TodoContext'
import {useState} from 'react'
import {useDispatch} from 'react-redux'

function TodoForm() {
  const [todoList, setTodoList] = useState("")
  const { addTodo } = useTodo()

  const add =() =>{

     if(!todoList) return

     addTodo({todo : todoList, completed:false})
     setTodoList("")
  }
// const [theme , setTheme ] = useState("light")
// const dispatch =useDispatch()



  return (
    <div className="flex gap-3 items-center mx-3">
        <input
            type="text"
            placeholder="+ New Task"
            className="bg-[#f9f9f9] dark:bg-[#2e3032] text-[#2e2a41] dark:text-[#d8d7da] text-m font-bold border-dashed border-[#2e2a41] border-2 h-10 p-5 rounded-2xl flex-1"
            value={todoList}
            onChange={(e) => setTodoList(e.target.value)}
        />
        <button
            className="bg-[#e60023] rounded-2xl text-white w-25 h-12 font-bold"
            onClick={add}
        >
            Add
        </button>
    </div>
  )
}

export default TodoForm