import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

const EditTask = ({ tasks, onUpdateTask }) => {
  const { id } = useParams();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (formData) => {
    onUpdateTask(id, formData);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Modifier la tâche</h1>
        <p className="mt-1 text-sm text-gray-500">
          Modifiez les détails de votre tâche
        </p>
      </div>

      <TaskForm 
        task={task}
        onSubmit={handleSubmit}
        isEditing={true}
      />
    </div>
  );
};

export default EditTask;