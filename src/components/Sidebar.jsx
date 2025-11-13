import {
  Home,
  Compass,
  PlaySquare,
  Library,
  History,
  Clock,
  ThumbsUp,
  ChevronDown,
  Youtube,
  Gamepad2,
  Radio,
} from 'lucide-react';

const Sidebar = () => {
  const mainMenu = [
    { icon: <Home size={20} />, label: 'Home' },
    { icon: <Compass size={20} />, label: 'Explore' },
    { icon: <PlaySquare size={20} />, label: 'Subscriptions' },
  ];

  const libraryMenu = [
    { icon: <Library size={20} />, label: 'Library' },
    { icon: <History size={20} />, label: 'History' },
    { icon: <PlaySquare size={20} />, label: 'Your Videos' },
    { icon: <Clock size={20} />, label: 'Watch Later' },
    { icon: <ThumbsUp size={20} />, label: 'Liked Videos' },
    { icon: <ChevronDown size={20} />, label: 'Show More' },
  ];

  const subscriptions = [
    'James Gouse',
    'Alan Cooper',
    'Marcus Levin',
    'Alexis Sears',
    'Jesica Lambert',
    'Anna White',
    'Skylar Dias',
  ];

  const moreFromYouTube = [
    { icon: <Youtube size={20} />, label: 'Youtube Premium' },
    { icon: <Gamepad2 size={20} />, label: 'Gaming' },
    { icon: <Radio size={20} />, label: 'Live' },
  ];

  return (
    <aside className="hidden md:flex flex-col bg-black text-white w-64 h-screen p-4 overflow-y-auto fixed top-0 left-0">
      {/* MAIN MENU */}
      <ul className="space-y-1">
        {mainMenu.map((item, i) => (
          <li
            key={i}
            className={`flex items-center gap-3 cursor-pointer hover:bg-[#303030] p-2 rounded-lg ${
              i === 0 ? 'bg-[#303030]' : ''
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <hr className="border-[#383838] my-4" />

      {/* LIBRARY */}
      <ul className="space-y-1">
        {libraryMenu.map((item, i) => (
          <li
            key={i}
            className="flex items-center gap-3 cursor-pointer hover:bg-[#303030] p-2 rounded-lg"
          >
            {item.icon}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <hr className="border-[#383838] my-4" />

      {/* SUBSCRIPTIONS */}
      <h2 className="text-sm font-semibold text-gray-400 mb-2">
        SUBSCRIPTIONS
      </h2>
      <ul className="space-y-1">
        {subscriptions.map((name, i) => (
          <li
            key={i}
            className="flex items-center gap-3 cursor-pointer hover:bg-[#303030] p-2 rounded-lg"
          >
            <div className="w-6 h-6 bg-gray-500 rounded-full"></div>
            <span className="text-sm">{name}</span>
          </li>
        ))}
        <li className="flex items-center gap-3 cursor-pointer hover:bg-[#303030] p-2 rounded-lg">
          <ChevronDown size={20} />
          <span>Show 13 more</span>
        </li>
      </ul>

      <hr className="border-[#383838] my-4" />

      {/* MORE FROM YOUTUBE */}
      <h2 className="text-sm font-semibold text-gray-400 mb-2">
        MORE FROM YOUTUBE
      </h2>
      <ul className="space-y-1">
        {moreFromYouTube.map((item, i) => (
          <li
            key={i}
            className="flex items-center gap-3 cursor-pointer hover:bg-[#303030] p-2 rounded-lg"
          >
            {item.icon}
            <span className="text-sm">{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
