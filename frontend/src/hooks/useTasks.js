import { useState, useEffect, useCallback, useMemo } from 'react';
import { loadTasks, saveTasks } from '../utils/localStorage';
import { checkAchievements } from '../utils/achievements';
import { scheduleTaskReminder } from '../utils/notifications';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [streakDays, setStreakDays] = useState(0);

  useEffect(() => {
    const loadedTasks = loadTasks();
    setTasks(loadedTasks);
    
    // Schedule notifications for existing tasks
    loadedTasks.forEach(task => {
      if (!task.completed) {
        scheduleTaskReminder(task);
      }
    });
  }, []);

  useEffect(() => {
    saveTasks(tasks);
    
    // Check for new achievements
    const stats = {
      total: tasks.length,
      completed: tasks.filter(task => task.completed).length,
      pending: tasks.filter(task => !task.completed).length
    };
    
    const newAchievements = checkAchievements(stats, tasks, streakDays);
    setAchievements(newAchievements);
  }, [tasks, streakDays]);

  const addTask = useCallback((task) => {
    const newTask = {
      id: Date.now().toString(),
      ...task,
      completed: false,
      createdAt: new Date().toISOString(),
      category: task.category || 'personal',
      tags: task.tags || [],
      subtasks: task.subtasks || [],
      estimatedTime: task.estimatedTime || null,
      actualTime: null
    };
    setTasks(prev => [...prev, newTask]);
    
    // Schedule notification if due date is set
    if (newTask.dueDate) {
      scheduleTaskReminder(newTask);
    }
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(task => task.completed).length,
    pending: tasks.filter(task => !task.completed).length,
    high: tasks.filter(task => task.priority === 'high').length,
    medium: tasks.filter(task => task.priority === 'medium').length,
    low: tasks.filter(task => task.priority === 'low').length
  }), [tasks]);

  const addSubtask = useCallback((taskId, subtask) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, subtasks: [...(task.subtasks || []), { id: Date.now().toString(), ...subtask, completed: false }] }
        : task
    ));
  }, []);

  const toggleSubtask = useCallback((taskId, subtaskId) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            subtasks: task.subtasks?.map(sub => 
              sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
            ) || []
          }
        : task
    ));
  }, []);

  const addTag = useCallback((taskId, tag) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, tags: [...(task.tags || []), tag] }
        : task
    ));
  }, []);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addSubtask,
    toggleSubtask,
    addTag,
    achievements,
    streakDays,
    stats
  };
};