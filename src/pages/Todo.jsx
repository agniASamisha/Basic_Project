import React, { useEffect, useRef, useState } from 'react'
import TodoItem from './TodoItem';
import './Todo.css'
let count = 0;

const Todo = () => {
    const [todos, setTodos] = useState([]);
  const inputRef = useRef(null)

  const add = ()=>{
    setTodos([...todos,{no:count++,text:inputRef.current.value, display:""}])
    inputRef.current.value = "";
    localStorage.setItem("todo_count",count)
  }

   useEffect(()=>{
   setTodos(JSON.parse(localStorage.getItem("todos")))
   count = localStorage.getItem("todo_count")
  },[])

  useEffect(()=>{
    setTimeout(() => {
       console.log(todos)
    localStorage.setItem("todos",JSON.stringify(todos))
    }, 1000);
   
  },[todos])

  
  return (
    <div className="col form">
       
            <label className="list" for="list">To do List<br/></label>
            
            <input type="text" ref={inputRef} className='Todos' placeholder='Enter task'/>
            <div>
            <button onClick={() => {add()}} type="button" className="push">Click</button>
            </div>
             <div className='todo-list'>
    {todos.map((item,index)=>{
      return <TodoItem key={index} setTodos={setTodos} no={item.no} display={item.display} text={item.text}/>
    })}
      </div>
    </div>
  )
}

export default Todo
