import React from 'react';
import TaskForm from '../components/TaskForm';

const AddTask = ({ onAddTask }) => {
  return (
    <div className="min-h-screen bg-[#1e293b] text-white flex items-center justify-center">
      <div className="w-full max-w-xl">
        <TaskForm onSubmit={onAddTask} />
      </div>
    </div>
  );
};

export default AddTask;