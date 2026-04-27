import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState(()=>{
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });
  const [search, setSearch] = useState("")

  useEffect(()=>{
    console.log(tasks)
    localStorage.setItem("tasks",JSON.stringify(tasks));
  }, [tasks])

  function addTask(){
    if (task.trim() === "") return;

    const newTask = {
      id : Date.now(),
      text : task,
      completed : false,
    };

    setTasks([...tasks,newTask]);
    setTask("");
  }

  function deleteTask(id){
    setTasks(tasks.filter((t) =>t.id !== id))
  }

  function toggleTask(id){
    setTasks(
      filteredTasks.map((t)=>
      t.id === id?{...t, completed: !t.completed}:t
      )
    );
  }

  function editTask(id){
    const newTask = prompt("Edit task:");
    if (!newTask || newTask.trim() === "") return;

    setTasks(filteredTasks.map((t)=>
    t.id === id ? {...t, text: newTask}:t
     )  );
  }

  const filteredTasks = tasks
  .filter((t)=>
    t.text.toLowerCase().includes(search.toLocaleLowerCase()
  ));
  return (
    <div className='App-header'>
      <h1>React To Do list</h1>
      <input value={search}
      type='text'
      placeholder='search task...'
      onChange={(e)=> setSearch(e.target.value)}/>
      <input
      value={task}
      onChange={(e)=>setTask(e.target.value)}
      style={{paddingRight : "100px",paddingTop: "30px" , margin : "30px",textAlign:"left"}}
      placeholder='Enter your task'/>
      <button onClick={addTask}>ADD</button>

      <ul>
        {filteredTasks.map((t)=>(
          <li key={t.id} style={{margin: "10px", "textsizeadjust" : "30px"}}>
            <span
            onClick={()=> toggleTask(t.id)}
            style={{
              textDecoration: t.completed ? "line-through" : "none",
              cursor : "pointer",
              margin : "20px",
            }}>
              {t.text}
            </span>
            <button onClick={()=>editTask(t.id)}>EDIT</button>
            <button onClick={()=>deleteTask(t.id)}>DELETE</button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
