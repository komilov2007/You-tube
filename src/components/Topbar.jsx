import { FaBars, FaSearch, FaMicrophone, FaBell } from 'react-icons/fa';
import { MdVideoCall, MdApps } from 'react-icons/md';
import Profil from '../assets/img/profil.png';
import Logo from '../assets/img/logo.svg';

const Topbar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="flex items-center justify-between px-2 sm:px-4 py-2 bg-black text-white sticky top-0 z-50">
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Mobile menu button */}
        <button
          className="md:hidden text-xl"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <FaBars />
        </button>

        <div className="flex items-center gap-1">
          <img
            src={Logo}
            alt="YouTube"
            className="w-20 sm:w-24 h-auto cursor-pointer"
          />
        </div>
      </div>

      <div className="flex items-center flex-grow max-w-md sm:max-w-xl mx-2">
        <div className="flex items-center bg-[#222] rounded-l-[20px] overflow-hidden border border-gray-700 flex-grow">
          <input
            type="text"
            placeholder="Search"
            className="flex-grow bg-transparent outline-none px-3 sm:px-4 py-1 sm:py-2 text-sm sm:text-base text-white"
          />
        </div>
        <button className="px-3 sm:px-5 py-3 bg-[#222] border border-gray-700 border-l-0 rounded-r-[20px] hover:bg-[#333] flex items-center justify-center">
          <FaSearch className="text-lg" />
        </button>
        <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-[#222] hover:bg-[#333] ml-3">
          <FaMicrophone className="text-lg" />
        </button>
      </div>

      <div className="flex items-center gap-3 ml-2 md:ml-4">
        <MdVideoCall className="text-2xl cursor-pointer hover:text-gray-300" />
        <MdApps className="text-2xl cursor-pointer hover:text-gray-300" />
        <FaBell className="text-xl cursor-pointer hover:text-gray-300" />
        <img
          src={Profil}
          alt="User Avatar"
          className="w-8 h-8 rounded-full cursor-pointer"
        />
      </div>
    </header>
  );
};

export default Topbar;
