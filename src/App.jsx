import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import FilterBar from './components/FilterBar';
import VideoGrid from './components/VideoGrid';
import Chips from './components/Chips';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen flex flex-col">
      <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex flex-1 relative">
        <div
          className="hidden md:flex flex-none h-screen
                        md:w-[15%] lg:w-[20%]"
        >
          <Sidebar />
        </div>

        <div
          className={`fixed inset-0 z-40 md:hidden transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } flex`}
        >
          <div
            className="bg-black bg-opacity-60 w-full"
            onClick={() => setSidebarOpen(false)}
          ></div>

          <div className="bg-[#202020] w-[30%] h-full p-4 overflow-y-auto">
            <Sidebar />
          </div>
        </div>
        <main className="flex-1 flex flex-col p-2 sm:p-4 overflow-x-hidden">
          <FilterBar />
          <VideoGrid />
        </main>
      </div>
    </div>
  );
};

export default App;
