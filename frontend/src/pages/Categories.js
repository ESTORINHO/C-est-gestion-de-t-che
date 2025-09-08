import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../utils/categories';

const Categories = ({ tasks, stats }) => {
  const categoryStats = Object.values(CATEGORIES).map(category => {
    const categoryTasks = tasks.filter(task => task.category === category.id);
    return {
      ...category,
      total: categoryTasks.length,
      completed: categoryTasks.filter(task => task.completed).length,
      pending: categoryTasks.filter(task => !task.completed).length
    };
  });

  return (
  <div className="min-h-screen bg-[#1e293b] text-white">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black mb-4 text-white">CATÉGORIES & PROJETS</h1>
            <p className="text-lg text-white mb-6">🎯 Organisez vos missions par domaine • Suivez vos progrès • Maîtrisez chaque aspect de votre vie</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {categoryStats.map((category) => (
              <div key={category.id} className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-full flex items-center justify-center">
                  <span className="text-white text-3xl">{category.icon}</span>
                </div>
                <h3 className="text-xl font-black mb-2 text-white">{category.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Total:</span>
                    <span className="font-bold text-white">{category.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Terminées:</span>
                    <span className="font-bold text-white">{category.completed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>En cours:</span>
                    <span className="font-bold text-white">{category.pending}</span>
                  </div>
                </div>
                <div className="w-full bg-[#1e293b] rounded-full h-3 mb-4">
                  <div 
                    className="bg-white h-3 rounded-full"
                    style={{ width: category.total > 0 ? `${(category.completed / category.total) * 100}%` : '0%' }}
                  ></div>
                </div>
                <Link
                  to={`/?category=${category.id}`}
                  className="inline-flex items-center px-6 py-3 bg-black text-white font-bold rounded-xl"
                >
                  Voir les tâches
                </Link>
              </div>
            ))}
          </div>

          <div className="bg-[#334155] rounded-xl shadow border border-gray-700 p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black mb-2 text-white">🚀 ACTIONS RAPIDES</h2>
              <p className="text-lg text-white">Créez une nouvelle tâche dans la catégorie de votre choix</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {Object.values(CATEGORIES).map(category => (
                <Link
                  key={category.id}
                  to={`/add?category=${category.id}`}
                  className="p-4 bg-white rounded-xl text-center"
                >
                  <div className="text-2xl mb-2 text-[#1e293b]">{category.icon}</div>
                  <div className="text-[#1e293b] font-bold text-sm">{category.name}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;