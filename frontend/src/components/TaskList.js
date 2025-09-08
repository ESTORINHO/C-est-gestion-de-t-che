import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import TaskItem from './TaskItem';

const TaskList = React.memo(({ tasks, onToggle, onDelete }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks;

    // Filtrage
    switch (filter) {
      case 'completed':
        filtered = tasks.filter(task => task.completed);
        break;
      case 'pending':
        filtered = tasks.filter(task => !task.completed);
        break;
      case 'high':
        filtered = tasks.filter(task => task.priority === 'high');
        break;
      case 'medium':
        filtered = tasks.filter(task => task.priority === 'medium');
        break;
      case 'low':
        filtered = tasks.filter(task => task.priority === 'low');
        break;
      default:
        filtered = tasks;
    }

    // Tri
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });
  }, [tasks, filter, sortBy]);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
          <span className="text-4xl">📝</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">Aucune tâche pour le moment</h3>
        <p className="text-gray-500 mb-6">Commencez par ajouter votre première tâche pour rester organisé.</p>
        <Link
          to="/add"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 transition-all duration-200 shadow-soft"
        >
          <span className="mr-2">✨</span>
          Créer ma première tâche
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center ${
              filter === 'all' 
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-soft' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">📋</span>
            Toutes ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center ${
              filter === 'pending' 
                ? 'bg-gradient-to-r from-warning-500 to-warning-600 text-white shadow-soft' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">⏳</span>
            En cours ({tasks.filter(t => !t.completed).length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center ${
              filter === 'completed' 
                ? 'bg-gradient-to-r from-success-500 to-success-600 text-white shadow-soft' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">✅</span>
            Terminées ({tasks.filter(t => t.completed).length})
          </button>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-gray-700 flex items-center">
            <span className="mr-2">🔄</span>
            Trier par:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-medium bg-white hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
          >
            <option value="created">📅 Date de création</option>
            <option value="priority">🎯 Priorité</option>
            <option value="dueDate">⏰ Date d'échéance</option>
            <option value="title">🏷️ Titre</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredAndSortedTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>

      {filteredAndSortedTasks.length === 0 && filter !== 'all' && (
        <div className="text-center py-8">
          <p className="text-gray-500">Aucune tâche ne correspond à ce filtre.</p>
        </div>
      )}
    </div>
  );
});

TaskList.displayName = 'TaskList';

export default TaskList;