import { useState } from 'react';

interface YouTubeEmbedProps {
  youtubeUrl: string;
  title: string;
}

export function YouTubeEmbed({ youtubeUrl, title }: YouTubeEmbedProps) {
  // The YouTube player pulls in over 1 MB of scripts, so load it only when someone presses play
  const [playing, setPlaying] = useState(false);

  // Extract video ID from YouTube URL
  const getVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(youtubeUrl);

  if (!videoId) {
    return (
      <div className="placeholder-bg w-full h-64 flex items-center justify-center card-hover">
        <div className="text-center">
          <div className="w-16 h-12 bg-red-600 rounded mx-auto mb-2 flex items-center justify-center smooth-bounce">
            <div className="w-0 h-0 border-l-8 border-l-[#b5b3a7] border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
          </div>
          <span className="text-[#1c1c1c] text-lg font-normal">Invalid YouTube URL</span>
        </div>
      </div>
    );
  }

  if (!playing) {
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play sound test: ${title}`}
        className="group relative block w-full aspect-video overflow-hidden rounded-lg bg-black"
      >
        <img
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          decoding="async"
          className="h-full w-full object-cover"
        />
        <span className="absolute left-1/2 top-1/2 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#1c1c1c]/90 text-[#a7a495] transition-colors duration-150 group-hover:bg-[#a7a495] group-hover:text-[#1c1c1c]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>
    );
  }

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  return (
    <div className="w-full aspect-video">
      <iframe
        src={embedUrl}
        title={title}
        className="w-full h-full rounded-lg"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}