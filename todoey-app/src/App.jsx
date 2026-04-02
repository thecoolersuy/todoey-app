import { useEffect, useState } from "react"
import TodoForm from "./components/TodoForm"
import TodoList from "./components/TodoList"
import { TodoProvider } from "./context/TodoContext"
import ToggleButton from "./components/ToggleButton"
import { useSelector } from "react-redux"

function App() {

  const [todoList, setTodoList] = useState([])
  const themeMode = useSelector((state)=> state.theme.themeMode)

  useEffect( ()=>{
    document.querySelector("html").classList.remove("light","dark")
    document.querySelector("html").classList.add(themeMode)


  }, [themeMode])

  const addTodo = (todo)=>{
     setTodoList((prev)=>[{id:Date.now(), ...todo},...prev])
  }

  const updateTodo = (id,todo)=>{
    setTodoList((prev)=> prev.map( (prevTodo) =>(prevTodo.id === id ? todo : prevTodo) ))
  }

  const removeTodo = (id) =>{
    setTodoList((prev)=> prev.filter( (todo) => todo.id !== id) )
  }
  const toggleComplete=(id) =>{
    setTodoList((prev) => prev.map((prevTodo) =>prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo ))
  }
  
  useEffect (()=>{
    const todos= JSON.parse(localStorage.getItem("todoList"))
    if(todos && todos.length > 0){
      setTodoList(todos)
    }
  },[])

  useEffect (()=>{
     
    localStorage.setItem("todoList",JSON.stringify(todoList))
  },[todoList])

  return (
    <TodoProvider value={{ todoList, addTodo, updateTodo, removeTodo, toggleComplete }}>
        <div className="bg-[#f9f9f9] dark:bg-[#1e1e21] min-h-screen py-10">
            <div className="max-w-xl mx-auto">  
                <ToggleButton /><br></br><br></br>
                <h1 className="text-2xl font-bold text-[#2e2a41] dark:text-[#d3d3d3] mb-5 text-center">
                    todoey app
                </h1>

                <div className="bg-white dark:bg-[#1e1e21] shadow-lg rounded-3xl p-5 flex flex-col gap-3">
                    <TodoForm />
                    {todoList.map((todo) => (
                        <div key={todo.id}>
                            <TodoList todo={todo} />
                        </div>
                    ))}
                </div>

            </div>
        </div>
    </TodoProvider>
  )
}
export default App

