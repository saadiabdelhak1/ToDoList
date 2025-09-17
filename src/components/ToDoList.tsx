import React, { useState } from 'react';

const ToDoList = () => {
    const [tasks, setTasks] = useState([""]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event: { target: { value: React.SetStateAction<string>; }; }){
      setNewTask(event.target.value);

    }

    function addTask(){
      if(newTask.trim() !== ""){
      setTasks(t => [...t, newTask]);
      setNewTask("");

    }}

    function deleteTask(index: number){
      const updatedTasks = tasks.filter((_, i) => i !== index);
      setTasks(updatedTasks);

    }

    function moveUP(index: number){
      if(index > 0){
        const updadatedTasks = [...tasks];
        [updadatedTasks[index],updadatedTasks[index - 1]]=
        [updadatedTasks[index - 1],updadatedTasks[index]]
        setTasks(updadatedTasks);
      }
      
    }

    function moveDown(index: number){

      if(index < tasks.length - 1){
        const updadatedTasks = [...tasks];
        [updadatedTasks[index],updadatedTasks[index + 1]]=
        [updadatedTasks[index + 1],updadatedTasks[index]]
        setTasks(updadatedTasks);
      }
    }
    
  return (
    <div className='to-do-list'><h1>To-Do-List</h1>
      <input
        type='text'
        placeholder='Add a Task...'
        value={newTask}
        onChange={handleInputChange}
      />
      <button
        className='add-button'
        onClick={addTask}  
      >Add</button>
      <ol>
        {tasks.map((task, index) => (
          <li>
            <span className='text'>{task}</span>
            <button 
              className='delete-button'
              onClick={() => deleteTask(index)}>
              Delete
            </button>
            <button 
              className='move-up-button'
              onClick={() => moveUP(index)}>
              ⬆️
            </button>
            <button 
              className='move-down-button'
              onClick={() => moveDown(index)}>
              ⬇️
            </button>
            

          </li>
          
        ))}
      </ol>


    </div>
  )
}

export default ToDoList
