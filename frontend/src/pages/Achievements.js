import React, { useState } from 'react';
import { ACHIEVEMENTS, checkAchievements } from '../utils/achievements';
import { calculateXP, calculateLevel } from '../utils/gamification';

const Achievements = ({ tasks, stats }) => {
  const [localStats, setLocalStats] = useState(stats);
  const xp = calculateXP(localStats.completed);
  const level = calculateLevel(xp);
  const unlockedAchievements = checkAchievements(localStats, tasks, 0);
  const unlockedIds = unlockedAchievements.map(a => a.id);

  // Simule l'ajout d'une tâche (pour test/démo)
  const handleAddTaskClick = () => {
    setLocalStats(prev => ({ ...prev, total: prev.total + 1 }));
  };

  return (
  <div className="min-h-screen bg-[#1e293b] text-white">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black mb-4 text-white">TROPHÉES & ACHIEVEMENTS</h1>
            <p className="text-lg text-white mb-6">🌟 Débloquez des récompenses • Montrez vos exploits • Devenez une légende de la productivité</p>
            <button
              onClick={handleAddTaskClick}
              className="mt-4 px-6 py-2 bg-black text-white rounded-xl font-bold shadow hover:bg-gray-900"
            >
              Simuler l'ajout d'une tâche
            </button>
          </div>

          <div className="bg-[#334155] rounded-xl shadow border border-gray-700 p-8 mb-12">
            <div className="text-center mb-8">
              <span className="inline-block px-6 py-3 bg-white text-[#1e293b] font-black rounded-full mb-4">{level.icon} {level.name}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-black text-white mb-2">{xp}</div>
                <div className="text-lg text-white">Points d'Expérience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-white mb-2">{unlockedAchievements.length}</div>
                <div className="text-lg text-white">Trophées Débloqués</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-white mb-2">{stats.completed}</div>
                <div className="text-lg text-white">Missions Accomplies</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.values(ACHIEVEMENTS).map((achievement) => {
              const isUnlocked = unlockedIds.includes(achievement.id);
              return (
                <div
                  key={achievement.id}
                  className={`rounded-xl shadow p-8 border ${isUnlocked ? 'bg-white text-[#1e293b] border-white' : 'bg-[#334155] text-white border-[#334155]'}`}
                >
                  <div className="text-center">
                    <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center shadow-lg ${isUnlocked ? 'bg-[#1e293b]' : 'bg-[#334155]'}`}>
                      <span className={`text-4xl ${isUnlocked ? 'text-white' : 'grayscale opacity-50 text-white'}`}>{achievement.icon}</span>
                    </div>
                    <h3 className="text-xl font-black mb-2 text-white">{achievement.name}</h3>
                    <p className="text-base mb-4 text-white">{achievement.description}</p>
                    {isUnlocked ? (
                      <div className="inline-block px-4 py-2 bg-[#1e293b] text-white font-bold rounded-xl">✅ DÉBLOQUÉ !</div>
                    ) : (
                      <div className="inline-block px-4 py-2 bg-[#334155] text-white font-bold rounded-xl">🔒 Verrouillé</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-[#334155] rounded-xl shadow border border-gray-700 p-8">
            <h2 className="text-2xl font-black text-white mb-8 text-center">📈 VOTRE PROGRESSION</h2>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-white">Trophées débloqués</span>
                <span className="text-2xl font-black text-white">
                  {unlockedAchievements.length} / {Object.keys(ACHIEVEMENTS).length}
                </span>
              </div>
              <div className="w-full bg-[#1e293b] rounded-full h-6">
                <div 
                  className="bg-white h-6 rounded-full"
                  style={{ width: `${(unlockedAchievements.length / Object.keys(ACHIEVEMENTS).length) * 100}%` }}
                ></div>
              </div>
              <div className="text-center">
                <p className="text-lg text-white">
                  {unlockedAchievements.length === Object.keys(ACHIEVEMENTS).length
                    ? "🎉 Félicitations ! Vous avez débloqué tous les trophées !"
                    : `Plus que ${Object.keys(ACHIEVEMENTS).length - unlockedAchievements.length} trophées à débloquer !`
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;