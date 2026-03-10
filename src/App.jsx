import React from 'react';
import AppRoutes from './components/Routes';
const App = () => {
  return (
    <div
      className="
    min-h-screen
    bg-cover
    bg-center
    bg-no-repeat
    bg-fixed
    bg-[url('/src/assets/mobileBack.svg')]
    md:bg-[url('/src/assets/background.svg')]
    bg-white
    md:bg-transparent
  "
    >
      <AppRoutes />
    </div>

  );
};

export default App;