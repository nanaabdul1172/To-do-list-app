import React, { useState } from 'react'
import Header from './Components.jsx/Header'
import InputList from './Components.jsx/InputList'
import TaskCard from './TaskCard'


export default function App() {
  const[taskName, settaskName] = useState([])
  const addTask = (name) => {
    const newTask = {
      id: Date.now(),
      name,
      completed: false,
    };
    settaskName([...taskName, newTask]);
  }
  const toggleTask = (id) => {
    settaskName(taskName.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }
  const deleteTask = (id) => {
    settaskName(taskName.filter(task => task.id !== id));
  }
  return (

    <div className='bg-gradient-to-b from-blue-100 to-blue-300 min-h-screen p-5'>
      <Header/>
      <InputList onAddTask={addTask}/> 
      <TaskCard tasks={taskName} onToggleTask={toggleTask} onDeleteTask={deleteTask}/>
    </div>
  )
}
