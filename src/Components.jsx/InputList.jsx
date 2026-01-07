import { Plus } from 'lucide-react';
import React, { useState } from 'react'

export default function InputList({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTask(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className='bg-[#f6f6f6] w-3/6 p-2 align-center m-auto rounded-lg'>
    <form onSubmit={handleSubmit}>
        <div className='flex p-5 gap-10 w-full'>
        <input className='border-2 border-blue-300 p-2 rounded-md w-full'
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new task"
        />
      <button type="submit" className='bg-blue-800 text-white flex rounded-md p-3'>
        <Plus size={20}/>
        Add

      </button>
      </div>
    </form>
    </div>
  )
}
