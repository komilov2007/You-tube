const VideoCard = ({ thumbnail, title, author, views, time }) => {
  return (
    <div className="bg-black rounded-xl shadow hover:shadow-lg transition p-4">
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />

      {/* User SVG va author */}
      <div className="flex items-center mb-2">
        {/* User SVG */}
        <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center mr-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gray-500"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
          </svg>
        </div>

        {/* Author text */}
        <div>
          <p className="font-semibold text-gray-700">{author}</p>
          <p className="text-gray-500 text-sm">
            {views} • {time}
          </p>
        </div>
      </div>

      {/* Video title */}
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
  );
};

export default VideoCard;
