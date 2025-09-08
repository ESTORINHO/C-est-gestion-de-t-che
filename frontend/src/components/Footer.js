import React from 'react';

const Footer = React.memo(() => {
  return (
  <footer className="bg-[#1e293b] border-t mt-auto shadow-lg">
  <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
  <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-[#334155] rounded-lg flex items-center justify-center shadow">
              <span className="text-white text-xl font-bold">📋</span>
            </div>
            <span className="text-white font-semibold text-lg tracking-wide">TaskManager</span>
          </div>
          <p className="text-center text-sm text-white flex items-center gap-2">
            <span className="mr-2 animate-pulse">❤️</span>
            Développé avec <span className="font-bold">React</span> & <span className="font-bold">Tailwind CSS</span>
            <span className="ml-2">•</span>
            <span className="ml-2">© 2025</span>
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-xs text-white bg-[#334155] px-3 py-1 rounded-full shadow hover:bg-[#1e293b] transition">⚡ Optimisé</span>
            <span className="text-xs text-white bg-[#334155] px-3 py-1 rounded-full shadow hover:bg-[#1e293b] transition">📱 Responsive</span>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;