import React, { useState, useMemo } from 'react';

const Calendar = ({ tasks }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const { monthTasks, calendarDays } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Tâches du mois
    const monthTasks = tasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate.getFullYear() === year && taskDate.getMonth() === month;
    });

    // Génération du calendrier
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const dayTasks = monthTasks.filter(task => {
        const taskDate = new Date(task.dueDate);
        return taskDate.toDateString() === date.toDateString();
      });

      days.push({
        date,
        isCurrentMonth: date.getMonth() === month,
        isToday: date.toDateString() === new Date().toDateString(),
        tasks: dayTasks
      });
    }

    return { monthTasks, calendarDays: days };
  }, [currentDate, tasks]);

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  return (
  <div className="min-h-screen bg-[#1e293b] text-white">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black mb-4 text-white">CALENDRIER DES MISSIONS</h1>
          </div>

          <div className="bg-[#334155] rounded-xl shadow border border-gray-700 p-8">
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => navigateMonth(-1)}
                className="p-4 bg-black text-white rounded-xl border border-gray-300"
              >
                ← Précédent
              </button>
              <h2 className="text-3xl font-black text-white">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <button
                onClick={() => navigateMonth(1)}
                className="p-4 bg-black text-white rounded-xl border border-gray-300"
              >
                Suivant →
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => (
                <div key={day} className="text-center font-bold text-white py-4 bg-[#1e293b] rounded-xl">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  className={`min-h-[120px] p-2 rounded-xl border-2 ${
                    day.isCurrentMonth
                      ? day.isToday
                        ? 'bg-white border-white text-[#1e293b]'
                        : 'bg-[#334155] border-[#334155] text-white'
                      : 'bg-[#1e293b] border-[#1e293b] opacity-50 text-white'
                  }`}
                >
                  <div className={`text-sm font-bold mb-2 ${
                    day.isToday ? 'text-[#1e293b]' : 'text-white'
                  }`}>
                    {day.date.getDate()}
                  </div>
                  <div className="space-y-1">
                    {day.tasks.slice(0, 3).map(task => (
                      <div
                        key={task.id}
                        className={`text-xs p-1 rounded truncate ${
                          task.completed
                            ? 'bg-white text-[#1e293b]'
                            : 'bg-[#334155] text-white'
                        }`}
                        title={task.title}
                      >
                        {task.completed ? '✅' : '⏰'} {task.title}
                      </div>
                    ))}
                    {day.tasks.length > 3 && (
                      <div className="text-xs text-white font-bold">
                        +{day.tasks.length - 3} autres
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white rounded"></div>
                <span className="text-sm text-white">Priorité haute</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-[#334155] rounded"></div>
                <span className="text-sm text-white">Priorité moyenne</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-[#1e293b] rounded"></div>
                <span className="text-sm text-white">Priorité basse</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white rounded"></div>
                <span className="text-sm text-white">Terminée</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;