import { useState } from 'react';
import VideoCard from './VideoCard';

const VideoGrid = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videoThumbs = [
    'https://youtu.be/s07oR6aHrAw?si=arBQkY7gbBX7PnF5',
    'https://youtu.be/RiVBrYuI5tE?si=CjZ9zaG37NhePKcu',
    'https://youtu.be/F0cmsLr1zDI?si=ielzEWp9jTOQ1KR8',
    'https://youtu.be/vw46sEplphg?si=cArwbu_CdiaJU5L_',
    'https://youtu.be/rqACI6mzV_o?si=ziL4bz5rtcMxHmb9',
    'https://youtu.be/7jDE2V0Q4Lc?si=WnUsOlYhB_KhxiFP',
    'https://youtu.be/NAcEdESlhjA?si=bE-OeeKJbNEZws62',
    'https://youtu.be/rWeQgSmZCv4?si=duicgLo0wuvhJYD-',
    'https://youtu.be/SoOjwJ0dYgM?si=3bKxEaXIVtPU4ojc',
    'https://youtu.be/Xu_qFLDpj2c?si=I3KMcNUKcQnw06AR',
    'https://youtu.be/W1O9fjKKIJE?si=0ntsY1uGjSwwpPqz',
    'https://youtu.be/gt7CCytee7E?si=zewjq6xcrVQ55iSU',
  ];

  const videos = videoThumbs.map((url, i) => {
    const videoId = url.split('youtu.be/')[1]?.split('?')[0];
    return {
      id: i + 1,
      title: `Qo‘shiq ${i + 1}`,
      author: 'Shoxrux Ergashev',
      thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      views: `${(i + 1) * 10}K`,
      time: `${i + 1} days ago`,
      videoId,
      link: url,
    };
  });

  if (!selectedVideo) {
    return (
      <div className="grid gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {videos.map((video) => (
          <div
            key={video.id}
            className="cursor-pointer"
            onClick={() => setSelectedVideo(video)}
          >
            <VideoCard
              thumbnail={video.thumbnail}
              title={video.title}
              author={video.author}
              views={video.views}
              time={video.time}
              link={video.link} // VideoCard ichida link mavjud
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-6">
      <button
        className="mb-4 px-4 py-2 bg-gray-800 text-white rounded"
        onClick={() => setSelectedVideo(null)}
      >
        Orqaga qaytish
      </button>
      <div className="max-w-4xl mx-auto">
        <iframe
          width="100%"
          height="500"
          src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
          title={selectedVideo.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <h2 className="text-2xl font-bold mt-4">{selectedVideo.title}</h2>
        <p className="text-gray-600">{selectedVideo.author}</p>
        <p className="text-gray-500">
          {selectedVideo.views} • {selectedVideo.time}
        </p>
      </div>
    </div>
  );
};

export default VideoGrid;
