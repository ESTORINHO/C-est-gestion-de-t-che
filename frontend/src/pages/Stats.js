import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { calculateXP, calculateLevel, getMotivationalMessage } from '../utils/gamification';

const Stats = ({ tasks, stats }) => {
  const xp = calculateXP(stats.completed);
  const level = calculateLevel(xp);
  const motivationalMessage = getMotivationalMessage(level, stats.completed);
  
  const chartData = useMemo(() => {
    const completionRate = stats.total > 0 ? (stats.completed / stats.total * 100).toFixed(1) : 0;
    
    const overdueTasks = tasks.filter(task => 
      task.dueDate && 
      new Date(task.dueDate) < new Date() && 
      !task.completed
    ).length;

    const upcomingTasks = tasks.filter(task => {
      if (!task.dueDate || task.completed) return false;
      const dueDate = new Date(task.dueDate);
      const today = new Date();
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      return dueDate >= today && dueDate <= nextWeek;
    }).length;

    return {
      completionRate,
      overdueTasks,
      upcomingTasks
    };
  }, [tasks, stats]);

  return (
  <div className="min-h-screen bg-[#1e293b] text-white">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black mb-4 text-white">STATISTIQUES</h1>
            <span className="block text-2xl font-bold mb-2 text-white">DE PERFORMANCE</span>
            <p className="text-lg text-white mb-6">🏆 Analysez vos performances • Suivez vos progrès • Atteignez l'excellence</p>
            <span className="inline-block px-6 py-3 bg-white text-[#1e293b] font-black rounded-full mb-4">{motivationalMessage}</span>
          </div>

          {stats.total === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#1e293b] text-4xl">📊</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-2">AUCUNE DONNÉE DISPONIBLE</h3>
              <p className="text-lg text-white mb-6">Créez vos premières missions pour débloquer vos statistiques !</p>
              <Link
                to="/add"
                className="inline-flex items-center px-8 py-4 text-xl font-black text-white bg-[#1e293b] rounded-xl border border-gray-700 shadow"
              >
                <span className="mr-2 text-2xl">⚡</span>
                COMMENCER L'AVENTURE
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700">
                <h2 className="text-2xl font-black mb-4 flex items-center justify-center text-white">🏆 PERFORMANCE GLOBALE</h2>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-black text-white">📈 Taux de réussite</span>
                  <span className="text-3xl font-black text-white">{chartData.completionRate}%</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-black text-white">⚠️ Missions en retard</span>
                  <span className="text-3xl font-black text-white">{chartData.overdueTasks}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-black text-white">📅 Prochaines missions</span>
                  <span className="text-3xl font-black text-white">{chartData.upcomingTasks}</span>
                </div>
              </div>
              <div className="bg-[#334155] rounded-xl shadow p-6 border border-gray-700">
                <h2 className="text-2xl font-black mb-4 flex items-center justify-center text-white">🎮 NIVEAU GAMING</h2>
                <div className="flex flex-col items-center">
                  <span className="text-5xl mb-2 text-white">{level.icon}</span>
                  <span className="text-xl font-black mb-2 text-white">{level.name}</span>
                  <span className="text-lg font-bold mb-2 text-white">{xp} XP</span>
                  <div className="flex justify-between w-full mt-4">
                    <div className="text-center">
                      <span className="text-2xl font-black text-white">{stats.completed}</span>
                      <div className="text-sm font-bold text-white">Victoires</div>
                    </div>
                    <div className="text-center">
                      <span className="text-2xl font-black text-white">{stats.pending}</span>
                      <div className="text-sm font-bold text-white">En cours</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stats;