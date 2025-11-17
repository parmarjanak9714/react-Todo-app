
import './App.css';
import React,{useState} from 'react';
function App() {
  const [task , setTask] = useState("");

  const [todos , setTodos] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();

    if(task.trim() === "") return;

    const NewTodo = {id: Date.now(),text: task.trim()};

    setTodos((prev) =>
    [NewTodo, ...prev]);

    setTask("");

  };

  const handleDelete = (id) =>{
    setTodos((prev) => prev.filter((t) => t.id !==id));
  }
  return (
    <div style={{padding: 20,maxWidth:600,margin:"0 auto"}}>
      <h2>Todo App</h2>
      <form onSubmit ={handleAdd}>
        <input value={task} onChange={(e) => setTask(e.target.value)}
        placeholder='Enter a task' style={{padding: 8 , width: "70%" ,marginRight: 8}}/>
        <button type='submit'>Add</button>
      </form>
      <ul style={{margin: 20}}>
        {todos.map((t) =>(
          <li key={t.id} style={{marginBottom: 8 , display:"flex" , justifyContent:"space-between"}}>
            <span>{t.text}</span>
            <button onClick={()=> handleDelete(t.id)}>Delete</button>
          </li>
        ))}

      </ul>
      
    </div>
  );
}

export default App;
