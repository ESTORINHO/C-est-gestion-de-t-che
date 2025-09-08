import React, { useState, useEffect } from 'react';
import { PomodoroTimer } from '../utils/pomodoro';

const PomodoroComponent = ({ taskId, onSessionComplete }) => {
  const [timer] = useState(() => new PomodoroTimer());
  const [currentTime, setCurrentTime] = useState(timer.currentTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkSession, setIsWorkSession] = useState(true);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    timer.on('onTick', setCurrentTime);
    timer.on('onComplete', (workSession) => {
      setIsWorkSession(workSession);
      setIsRunning(false);
    });
    timer.on('onWorkComplete', (sessions) => {
      setSessionsCompleted(sessions);
      onSessionComplete?.(taskId, sessions);
    });

    return () => {
      timer.pause();
    };
  }, [timer, taskId, onSessionComplete]);

  const handleStart = () => {
    timer.start();
    setIsRunning(true);
  };

  const handlePause = () => {
    timer.pause();
    setIsRunning(false);
  };

  const handleReset = () => {
    timer.reset();
    setIsRunning(false);
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 border-2 border-gray-200 shadow-xl">
      <div className="text-center mb-6">
        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
          <span className="text-white text-2xl">🍅</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {isWorkSession ? '🔥 Session de Travail' : '☕ Pause'}
        </h3>
        <div className="text-4xl font-black text-gray-900 mb-4">
          {timer.formatTime(currentTime)}
        </div>
      </div>

      <div className="flex justify-center space-x-4 mb-4">
        {!isRunning ? (
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg"
          >
            ▶️ Démarrer
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg"
          >
            ⏸️ Pause
          </button>
        )}
        
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg"
        >
          🔄 Reset
        </button>
      </div>

      <div className="text-center">
        <div className="text-sm text-gray-600 mb-2">
          Sessions complétées: <span className="font-bold text-green-600">{sessionsCompleted}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(sessionsCompleted % 4) * 25}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default PomodoroComponent;