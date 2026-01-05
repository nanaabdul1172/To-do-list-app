import React from 'react'
import { Trash2 } from 'lucide-react'

export default function TaskCard({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} className="task-item">
            <div className='bg-[#f6f6f6]  text-2xl font w-3/6 p-8 gap-10 m-auto rounded-md flex my-2 justify-between items-center'>
               <div className='flex gap-5'>
                  <input className='w-7 h-7 justify-center'
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                  />
                   <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                      {task.name}
                   </span>
              </div>
          <button onClick={() => onDeleteTask(task.id)}>
            <Trash2 size={20} className='text-red-800 hover:bg-red-200 ' />
          </button>
          </div>
        </div>
      ))}
    </div>
  )
}
