import { createContext, useContext } from "react";

const TodoContext = createContext({
    todoList:[],
    addTodo : (todo) =>{},
    updateTodo: (id,todo)=>{ },
    removeTodo: (id) =>{},
    toggleComplete: (id)=>{}
});

export const TodoProvider = TodoContext.Provider

export const useTodo=() =>{
      return useContext(TodoContext)
}

