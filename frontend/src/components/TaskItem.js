import React from 'react';
import { Link } from 'react-router-dom';

const TaskItem = React.memo(({ task, onToggle, onDelete }) => {
  const priorityConfig = {
    high: { 
      bg: 'bg-gradient-to-r from-danger-50 to-red-50', 
      text: 'text-danger-700', 
      border: 'border-danger-200',
      icon: '🔥',
      label: 'Haute'
    },
    medium: { 
      bg: 'bg-gradient-to-r from-warning-50 to-yellow-50', 
      text: 'text-warning-700', 
      border: 'border-warning-200',
      icon: '⚠️',
      label: 'Moyenne'
    },
    low: { 
      bg: 'bg-gradient-to-r from-success-50 to-green-50', 
      text: 'text-success-700', 
      border: 'border-success-200',
      icon: '🟢',
      label: 'Basse'
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
  const priority = priorityConfig[task.priority];

  return (
    <div className={`group bg-white rounded-xl shadow-soft border hover:shadow-glow transition-all duration-300 p-5 animate-slide-up ${
      task.completed ? 'opacity-60 scale-98' : 'hover:scale-[1.02]'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <div className="relative">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className="w-5 h-5 text-primary-600 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200"
            />
            {task.completed && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold text-lg leading-tight transition-all duration-200 ${
              task.completed ? 'line-through text-gray-500' : 'text-gray-900 group-hover:text-primary-700'
            }`}>
              {task.title}
            </h3>
            {task.description && (
              <p className={`mt-2 text-sm leading-relaxed ${
                task.completed ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {task.description}
              </p>
            )}
            <div className="flex items-center flex-wrap gap-3 mt-3">
              <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${
                priority.bg
              } ${priority.text} ${priority.border}`}>
                <span className="mr-1">{priority.icon}</span>
                {priority.label}
              </span>
              {task.dueDate && (
                <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${
                  isOverdue 
                    ? 'bg-danger-100 text-danger-700 border border-danger-200' 
                    : 'bg-gray-100 text-gray-600 border border-gray-200'
                }`}>
                  <span className="mr-1">📅</span>
                  {formatDate(task.dueDate)}
                  {isOverdue && <span className="ml-1">⚠️</span>}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Link
            to={`/edit/${task.id}`}
            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 hover:text-primary-700 transition-all duration-200"
          >
            <span className="mr-1">✏️</span>
            Modifier
          </Link>
          <button
            onClick={() => onDelete(task.id)}
            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-danger-600 bg-danger-50 rounded-lg hover:bg-danger-100 hover:text-danger-700 transition-all duration-200"
          >
            <span className="mr-1">🗑️</span>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
});

TaskItem.displayName = 'TaskItem';

export default TaskItem;