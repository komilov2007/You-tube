const FilterBar = () => {
  const items = [
    'All',
    'You tube',
    'Instagram',
    'Tik tok',
    'Netflix',
    'Twiter',
    'Spotify',
    'Discord',
    'Tesla',
    'Item',
  ];
  return (
    <div className="flex gap-3 overflow-x-auto bg-black text-white px-4 py-2 scrollbar-hide">
      {items.map((item, i) => (
        <button
          key={i}
          className={`${
            i === 0 ? 'bg-white text-black' : 'bg-[#303030]'
          } px-4 py-1 rounded-lg whitespace-nowrap hover:bg-white hover:text-black`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
