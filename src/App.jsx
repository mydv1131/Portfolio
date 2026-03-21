import React from 'react';
import AppRoutes from './components/Routes';
const App = () => {
  return (
    <div className="min-h-screen w-full relative flex flex-col text-slate-100 font-sans">
      {/* Global Animated Background */}
      <div className="bg-mesh"></div>
      
      <main className="grow z-10 w-full">
        <AppRoutes />
      </main>
    </div>
  );
};

export default App;