import React from 'react';
import { Link } from 'react-router-dom';
import TaskList from '../components/TaskList';
import { calculateXP, calculateLevel, getMotivationalMessage } from '../utils/gamification';

const Dashboard = ({ tasks, onToggle, onDelete, stats }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const xp = calculateXP(stats.completed);
  const level = calculateLevel(xp);
  const motivationalMessage = getMotivationalMessage(level, stats.completed);

  return (
    <div className="min-h-screen bg-[#1e293b] text-white">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black mb-4 text-white">TABLEAU DE BORD</h1>
            <span className="block text-2xl font-bold mb-2 text-white">DE LA PRODUCTIVITÉ</span>
            <p className="text-lg text-white mb-6">🎯 Transformez vos rêves en réalité • Dominez vos objectifs • Devenez la meilleure version de vous-même</p>
            <Link
              to="/add"
              className="px-8 py-4 text-xl font-black text-white bg-black rounded-xl border border-gray-300 shadow"
            >
              <span className="mr-2 text-2xl">⚡</span>
              CRÉER UNE MISSION
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">📋 Missions totales</span>
                <span className="text-3xl font-black text-white">{stats.total}</span>
              </div>
            </div>
            <div className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">🔥 En bataille</span>
                <span className="text-3xl font-black text-white">{stats.pending}</span>
              </div>
            </div>
            <div className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">🏆 Victoires</span>
                <span className="text-3xl font-black text-white">{stats.completed}</span>
              </div>
            </div>
            <div className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">✨ Score final</span>
                <span className="text-3xl font-black text-white">{completionRate}%</span>
              </div>
            </div>
          </div>

          <div className="bg-[#334155] rounded-xl shadow border border-gray-700 p-8">
            <div className="text-center mb-8">
              <span className="inline-block px-6 py-3 bg-white text-[#1e293b] font-black rounded-full mb-4">🎮 CENTRE DE COMMANDEMENT 🎮</span>
              <span className="inline-block px-6 py-3 bg-[#1e293b] text-white font-bold rounded-full mb-4">{motivationalMessage}</span>
            </div>
            {stats.total > 0 ? (
              <div className="flex justify-center space-x-8 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-2">
                    <span className="text-white text-xl font-bold">{stats.pending}</span>
                  </div>
                  <p className="text-white font-bold">Missions Actives</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-2">
                    <span className="text-white text-xl font-bold">{stats.completed}</span>
                  </div>
                  <p className="text-white font-bold">Victoires</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-2">
                    <span className="text-white text-xl font-bold">{completionRate}%</span>
                  </div>
                  <p className="text-white font-bold">Taux de Réussite</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 bg-black rounded-full flex items-center justify-center">
                  <span className="text-white text-4xl">🚀</span>
                </div>
                <h3 className="text-2xl font-black text-white mb-2">PRÊT POUR L'AVENTURE ?</h3>
                <p className="text-lg text-white mb-6">Votre première mission vous attend !</p>
                <Link
                  to="/add"
                  className="inline-flex items-center px-8 py-4 text-xl font-black text-white bg-black rounded-xl border border-gray-300 shadow"
                >
                  <span className="mr-2 text-2xl">⚡</span>
                  COMMENCER L'AVENTURE
                </Link>
              </div>
            )}
            {stats.total > 0 && (
              <div className="mt-8">
                <TaskList
                  tasks={tasks}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;