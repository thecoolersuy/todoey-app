import React from 'react'
import { useTodo } from '../context/TodoContext'
import { useState } from 'react'

function TodoList({todo}) {

  const {updateTodo, removeTodo, toggleComplete } = useTodo()

  const [ isTodoEditable, setTodoEditable] = useState(false)
  const [ todoMessage, setTodoMessage] = useState(todo.todo)

  const update =()=>{
    updateTodo(todo.id, {...todo, todo: todoMessage})
    setTodoEditable(false)
  }

  const toggle = () =>{
       toggleComplete(todo.id)
  }
  return (


        <div
            className={`flex  items-center rounded-lg px-3 py-1.5 gap-x-3  duration-10 bg-[#f0f5ff] dark:bg-[#2e3032] text-black ${
                todo.completed ? "bg-[#f4f4f4]" : "bg-[#ffffff]"
            }`}
        >
            <input
                type="checkbox"
                className="cursor-pointer w-10 h-10  accent-[#000000] "
                checked={todo.completed}
                onChange={toggle}
            
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg text-[black] dark:text-[#ecebee] ${
                    isTodoEditable ? "border-black/10 px-2" : "border-transparent"
                } ${todo.completed ? "line-through" : ""}`}
                value={todoMessage}
                onChange={(e) => setTodoMessage(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className="inline-flex w-20 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        update();
                    } else setTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "Save" : "Edit"}
            </button>
            {/* Delete Todo Button */}
            <button
                className="inline-flex w-20 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
                onClick={() => removeTodo(todo.id)}
            >
                Remove
            </button>
        </div>
    );
}

export default TodoList