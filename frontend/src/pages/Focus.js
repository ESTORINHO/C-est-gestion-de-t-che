import React, { useState, useMemo } from 'react';
import PomodoroComponent from '../components/PomodoroTimer';
import { requestNotificationPermission } from '../utils/notifications';

const Focus = ({ tasks = [], onToggle }) => {
  const [selectedTask, setSelectedTask] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const pendingTasks = useMemo(() => tasks.filter(task => !task.completed), [tasks]);
  const highPriorityTasks = useMemo(() => pendingTasks.filter(task => task.priority === 'high'), [pendingTasks]);

  const enableNotifications = async () => {
    const granted = await requestNotificationPermission();
    setNotificationsEnabled(granted);
  };

  const handleSessionComplete = (taskId, sessions) => {
    if (sessions >= 4) {
      onToggle(taskId);
    }
  };

  return (
  <div className="min-h-screen bg-[#1e293b] text-white p-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center">
            <span className="mr-2">🔥</span>
            Tâches prioritaires
          </h3>
          <div className="space-y-2">
            {highPriorityTasks.length === 0 ? (
              <p className="text-sm text-white italic">Aucune tâche prioritaire disponible.</p>
            ) : (
              highPriorityTasks.slice(0, 3).map(task => (
                <div key={task.id}>
                  <button
                    onClick={() => setSelectedTask(task)}
                    className={`w-full p-4 text-left rounded-xl border transition ${
                      selectedTask?.id === task.id
                        ? 'border-white bg-[#334155]'
                        : 'border-gray-700 bg-[#334155]'
                    }`}
                    aria-pressed={selectedTask?.id === task.id}
                  >
                    <div className="font-bold text-white">{task.title}</div>
                    {task.description && (
                      <div className="text-sm text-white mt-1">{task.description}</div>
                    )}
                  </button>
                </div>
              ))
            )}
          </div>

          <h3 className="text-lg font-bold text-white mb-3 mt-8 flex items-center">
            <span className="mr-2">📋</span>
            Autres missions
          </h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {pendingTasks.filter(task => task.priority !== 'high').slice(0, 5).map(task => (
              <div key={task.id}>
                <button
                  onClick={() => setSelectedTask(task)}
                  className={`w-full p-4 text-left rounded-xl border transition ${
                    selectedTask?.id === task.id
                      ? 'border-black bg-gray-200'
                      : 'border-gray-300 bg-gray-100'
                  }`}
                  aria-pressed={selectedTask?.id === task.id}
                >
                  <div className="font-bold text-black">{task.title}</div>
                  {task.description && (
                    <div className="text-sm text-white mt-1">{task.description}</div>
                  )}
                  <div className="flex items-center mt-2 space-x-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        task.priority === 'medium'
                          ? 'bg-[#1e293b] text-white'
                          : 'bg-[#334155] text-white'
                      }`}
                    >
                      {task.priority === 'medium' ? '⚠️ Moyenne' : '🟢 Basse'}
                    </span>
                    {task.dueDate && (
                      <span className="text-xs text-gray-500">
                        📅 {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                      </span>
                    )}
                  </div>
                </button>
              </div>
            ))}
          </div>

          {selectedTask && (
            <div className="mt-6 p-4 bg-[#334155] rounded-xl border border-gray-700">
              <h4 className="font-bold text-white mb-2">✅ Mission sélectionnée :</h4>
              <p className="text-white font-medium">{selectedTask.title}</p>
            </div>
          )}

          {!notificationsEnabled && (
            <div className="mt-4">
              <button
                onClick={enableNotifications}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                🔔 Activer les notifications
              </button>
            </div>
          )}
        </div>

        {/* Pomodoro Timer Section */}
        <div className="lg:col-span-2">
          {selectedTask ? (
            <PomodoroComponent
              task={selectedTask}
              onComplete={(sessions) => handleSessionComplete(selectedTask.id, sessions)}
              notificationsEnabled={notificationsEnabled}
            />
          ) : (
            <div className="text-center text-gray-500 italic mt-10">
              Sélectionne une tâche pour commencer une session Pomodoro.
            </div>
          )}

          {/* Productivity Tips */}
            <div className="mt-16 bg-[#334155] rounded-xl shadow border border-gray-700 p-8">
            <h2 className="text-2xl font-black text-white mb-8 text-center">🧠 CONSEILS DE PRODUCTIVITÉ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-[#1e293b] rounded-xl">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-bold text-white mb-2">Focus Total</h3>
                <p className="text-sm text-white">Éliminez toutes les distractions pendant 25 minutes</p>
              </div>
              <div className="text-center p-6 bg-[#1e293b] rounded-xl">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="font-bold text-white mb-2">Respectez le Timer</h3>
                <p className="text-sm text-white">Ne dépassez jamais les 25 minutes de travail</p>
              </div>
              <div className="text-center p-6 bg-[#1e293b] rounded-xl">
                <div className="text-4xl mb-4">☕</div>
                <h3 className="font-bold text-white mb-2">Pauses Obligatoires</h3>
                <p className="text-sm text-white">5 minutes de pause entre chaque session</p>
              </div>
              <div className="text-center p-6 bg-[#1e293b] rounded-xl">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="font-bold text-white mb-2">Célébrez</h3>
                <p className="text-sm text-white">Récompensez-vous après 4 sessions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Focus;
