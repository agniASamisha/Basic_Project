import { FaCheckCircle, FaRegCheckCircle, FaRegCircle,FaTrash } from "react-icons/fa";
import './Todo.css'
const TodoItem= ({ no, setTodos, display, text }) => {
  
  const deleteTodo = (no) =>{
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo) => todo.no!==no);
    setTodos(data)
  }

  const toggle = (no)=>{
    let data = JSON.parse(localStorage.getItem("todos"))
    for(let i = 0; i < data.length; i++){
      if(data[i].no===no) {
        if(data[i].display===""){
          data[i].display = "line-through";
        }
        else{
           data[i].display = "";
        }
        break;
      }
    }
    setTodos(data)
  }
  
  return (
    <div className="todo" style={{ display: "flex", gap: "45px", fontSize: "20px" }}>
      <div className={`todoitems-container ${display}`} onClick={()=>{toggle(no)}}>
        {display === "" ? <FaRegCircle/> : <FaCheckCircle/>}
      </div>
       <div className={`${display}`}>{text}</div> 
      <div onClick={()=>deleteTodo(no)}>{<FaTrash/>}</div>
    </div>
  )
}

export default TodoItem