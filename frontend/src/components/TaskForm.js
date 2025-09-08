import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TaskForm = ({ task, onSubmit, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    category: 'personal',
    estimatedTime: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'medium',
        dueDate: task.dueDate || ''
      });
    }
  }, [task]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est obligatoire';
    }
    
    if (formData.dueDate && new Date(formData.dueDate) < new Date().setHours(0, 0, 0, 0)) {
      newErrors.dueDate = 'La date d\'échéance ne peut pas être dans le passé';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit(formData);
    navigate('/');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Effacer l'erreur quand l'utilisateur commence à taper
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#1e293b] text-white py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black mb-2 text-white">{isEditing ? 'Modifier une tâche' : 'Ajouter une tâche'}</h1>
          <p className="text-lg text-white">{isEditing ? 'Modifiez les détails de votre tâche.' : 'Créez une nouvelle tâche à accomplir.'}</p>
        </div>
        <div className="bg-[#334155] border border-gray-700 rounded-xl shadow p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Titre avec effet magique */}
            <div className="space-y-2">
              <label htmlFor="title" className="block text-lg font-bold text-white mb-1">Titre *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl text-lg font-semibold bg-[#1e293b] text-white focus:outline-none focus:border-white ${errors.title ? 'border-red-400 bg-red-50' : 'border-gray-700'}`}
                placeholder="Ex: Conquérir le monde, Apprendre le japonais..."
              />
              {errors.title && (
                <div className="mt-2 p-2 bg-red-50 border border-red-300 rounded text-red-700 text-sm">⚠️ {errors.title}</div>
              )}
            </div>

            {/* Description magique */}
            <div className="space-y-2">
              <label htmlFor="description" className="block text-lg font-bold text-white mb-1">Description</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-700 rounded-xl text-base bg-[#1e293b] text-white focus:outline-none focus:border-white"
                placeholder="Décrivez votre plan, étapes, ressources..."
              />
            </div>

            {/* Priorité et Date avec effets spectaculaires */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label htmlFor="category" className="block text-lg font-bold text-white mb-1">Catégorie</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category || 'personal'}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-700 rounded-xl text-base bg-[#1e293b] text-white focus:outline-none focus:border-white"
                >
                  <option value="work">Travail</option>
                  <option value="personal">Personnel</option>
                  <option value="study">Études</option>
                  <option value="health">Santé</option>
                  <option value="hobby">Loisirs</option>
                  <option value="shopping">Courses</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="priority" className="block text-lg font-bold text-white mb-1">Priorité</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-700 rounded-xl text-base bg-[#1e293b] text-white focus:outline-none focus:border-white"
                >
                  <option value="low">Basse</option>
                  <option value="medium">Moyenne</option>
                  <option value="high">Haute</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="dueDate" className="block text-lg font-bold text-white mb-1">Date limite</label>
                <input
                  type="date"
                  id="dueDate"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-xl text-base bg-[#1e293b] text-white focus:outline-none focus:border-white ${errors.dueDate ? 'border-red-400 bg-red-50' : 'border-gray-700'}`}
                />
                {errors.dueDate && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-300 rounded text-red-700 text-sm">⚠️ {errors.dueDate}</div>
                )}
              </div>
            </div>
            
            {/* Temps estimé */}
            <div className="space-y-2">
              <label htmlFor="estimatedTime" className="block text-lg font-bold text-white mb-1">Temps estimé (optionnel)</label>
              <input
                type="number"
                id="estimatedTime"
                name="estimatedTime"
                value={formData.estimatedTime}
                onChange={handleChange}
                placeholder="En minutes"
                className="w-full px-4 py-3 border border-gray-700 rounded-xl text-base bg-[#1e293b] text-white focus:outline-none focus:border-white"
              />
            </div>

            {/* Boutons spectaculaires */}
            <div className="pt-8 border-t border-gray-700 mt-8">
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="px-8 py-3 text-lg font-bold text-white bg-[#334155] border border-white rounded-xl hover:bg-[#1e293b] focus:outline-none focus:border-white transition"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  className="px-10 py-4 text-lg font-bold text-white bg-[#1e293b] border border-white rounded-xl hover:bg-[#334155] focus:outline-none focus:border-white transition"
                >
                  {isEditing ? 'Enregistrer' : 'Ajouter'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;