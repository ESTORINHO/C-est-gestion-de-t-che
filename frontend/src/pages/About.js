import React from 'react';

const About = () => {
  return (
  <div className="min-h-screen bg-[#1e293b] text-white font-sans">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-black mb-4 text-white tracking-wide drop-shadow-lg animate-fade-in">TASKMANAGER</h1>
            <span className="block text-3xl font-bold mb-2 text-white animate-fade-in">L'ÉVOLUTION</span>
            <p className="text-xl text-white mb-6 animate-fade-in-slow">🎆 L'application qui transforme vos rêves en réalité • Votre compagnon ultime vers le succès</p>
          </div>

          <div className="bg-[#1e293b] rounded-xl shadow-xl border border-gray-700 p-8 mb-12 transition-all duration-300 hover:scale-[1.01]">
            <div className="text-center mb-8">
              <span className="inline-block px-8 py-4 bg-white text-[#1e293b] font-black rounded-full mb-4 shadow-lg animate-bounce">🎆 L'APPLICATION QUI CHANGE TOUT 🎆</span>
              <p className="text-2xl text-white leading-relaxed mb-8 animate-fade-in-slow">
                TaskManager n'est pas juste une application de tâches.<br/>C'est votre <span className="font-black underline decoration-white">système de transformation personnelle</span>, conçu pour vous propulser vers vos objectifs les plus ambitieux !
              </p>
            </div>

            <h2 className="text-3xl font-black text-white mb-8 text-center tracking-wide animate-fade-in">SUPER-POUVOIRS INCLUS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <>
                <a href="/" className="block p-6 bg-[#334155] rounded-xl border border-gray-700 shadow-lg hover:scale-105 transition-all cursor-pointer group focus:outline-none focus:ring-2 focus:ring-white">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-3 animate-pulse group-hover:text-yellow-400">🎯</span>
                    <h3 className="text-xl font-bold text-white group-hover:text-yellow-400">Gestion Ultra-Efficace</h3>
                  </div>
                  <p className="text-white text-base group-hover:text-yellow-400">Création, modification, suppression de missions avec une interface minimaliste</p>
                  <span className="mt-4 inline-block px-4 py-2 bg-white text-[#1e293b] font-bold rounded-full shadow hover:bg-yellow-400 hover:text-[#1e293b] transition">Accéder aux fonctionnalités</span>
                </a>
                <div className="p-6 bg-[#334155] rounded-xl border border-gray-700 shadow-lg hover:scale-105 transition-all">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-3 animate-pulse">🔥</span>
                    <h3 className="text-xl font-bold text-white">Système de Priorités</h3>
                  </div>
                  <p className="text-white text-base">Classez vos missions par urgence : Zen Mode, Mission Importante, CODE ROUGE !</p>
                </div>
                <a href="/achievements" className="block p-6 bg-[#334155] rounded-xl border border-gray-700 shadow-lg hover:scale-105 transition-all cursor-pointer group focus:outline-none focus:ring-2 focus:ring-white">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-3 animate-pulse group-hover:text-yellow-400">🎮</span>
                    <h3 className="text-xl font-bold text-white group-hover:text-yellow-400">Gamification Totale</h3>
                  </div>
                  <p className="text-white text-base group-hover:text-yellow-400">Gagnez de l'XP, débloquez des niveaux, devenez une légende de la productivité !</p>
                  <span className="mt-4 inline-block px-4 py-2 bg-white text-[#1e293b] font-bold rounded-full shadow hover:bg-yellow-400 hover:text-[#1e293b] transition">Voir les trophées et XP</span>
                </a>
                <div className="p-6 bg-[#334155] rounded-xl border border-gray-700 shadow-lg hover:scale-105 transition-all">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-3 animate-pulse">📊</span>
                    <h3 className="text-xl font-bold text-white">Analytics de Performance</h3>
                  </div>
                  <p className="text-white text-base">Statistiques détaillées, suivi de progression</p>
                </div>
              </>
            </div>

            <h2 className="text-3xl font-black text-white mb-8 text-center tracking-wide animate-fade-in">TECHNOLOGIES DE POINTE</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="text-center p-6 bg-[#334155] rounded-xl shadow-lg hover:scale-105 transition-all">
                <span className="text-4xl animate-pulse">⚙️</span>
                <div className="font-bold text-white text-xl mb-2">React.js</div>
                <div className="text-base text-white">Framework moderne</div>
              </div>
              <div className="text-center p-6 bg-[#334155] rounded-xl shadow-lg hover:scale-105 transition-all">
                <span className="text-4xl animate-pulse">🎨</span>
                <div className="font-bold text-white text-xl mb-2">Tailwind CSS</div>
                <div className="text-base text-white">Design system</div>
              </div>
              <div className="text-center p-6 bg-[#334155] rounded-xl shadow-lg hover:scale-105 transition-all">
                <span className="text-4xl animate-pulse">🧭</span>
                <div className="font-bold text-white text-xl mb-2">React Router</div>
                <div className="text-base text-white">Navigation SPA</div>
              </div>
              <div className="text-center p-6 bg-[#334155] rounded-xl shadow-lg hover:scale-105 transition-all">
                <span className="text-4xl animate-pulse">🧪</span>
                <div className="font-bold text-white text-xl mb-2">Jest</div>
                <div className="text-base text-white">Tests unitaires</div>
              </div>
            </div>

            <div className="bg-[#334155] rounded-xl p-8 border border-gray-700 text-center shadow-lg mt-8">
              <h3 className="text-3xl font-black text-white mb-4 flex items-center justify-center animate-fade-in">
                <span className="mr-3 text-4xl animate-pulse">👨‍💻</span>
                DÉVELOPPÉ AVEC PASSION
              </h3>
              <p className="text-xl text-white leading-relaxed mb-6 animate-fade-in-slow">
                Cette application a été créée comme projet d'apprentissage React.js, en suivant les meilleures pratiques de développement moderne et en mettant l'accent sur l'expérience utilisateur et la performance.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center px-5 py-3 bg-white rounded-full text-[#1e293b] font-bold shadow-lg hover:bg-[#334155] hover:text-white transition cursor-pointer animate-bounce">✨ Design minimaliste</div>
                <div className="flex items-center px-5 py-3 bg-white rounded-full text-[#1e293b] font-bold shadow-lg hover:bg-[#334155] hover:text-white transition cursor-pointer animate-bounce">⚡ Performance optimisée</div>
                <div className="flex items-center px-5 py-3 bg-white rounded-full text-[#1e293b] font-bold shadow-lg hover:bg-[#334155] hover:text-white transition cursor-pointer animate-bounce">📱 Responsive</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;