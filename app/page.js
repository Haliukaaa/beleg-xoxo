"use client";
import { useState } from "react";
import { videos } from "./videos";

function getRandom(arr, current) {
  const others = arr.filter((v) => v !== current);
  return others[Math.floor(Math.random() * others.length)] || arr[0];
}

export default function Home() {
  const [videoId, setVideoId] = useState(
    videos.greeting[Math.floor(Math.random() * videos.greeting.length)]
  );
  const [active, setActive] = useState("greeting");

  function handleMood(mood) {
    setActive(mood);
    setVideoId(getRandom(videos[mood], videoId));
  }

  const src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=0&rel=0&modestbranding=1`;

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-10 gap-8">
      <div className="w-full max-w-sm aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
        <iframe
          key={videoId}
          src={src}
          className="w-full h-full"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>

      <div className="flex flex-col gap-3 w-full max-w-sm">
        <p className="text-white/50 text-sm text-center">Өнөөдөр чи ямар mood-тэй байна?</p>

        <button
          onClick={() => handleMood("greeting")}
          className={`w-full py-3 rounded-full text-white text-sm transition-all border ${
            active === "greeting"
              ? "bg-purple-600/50 border-purple-400"
              : "bg-white/5 border-white/15 hover:bg-white/10"
          }`}
        >
          🎂 Төрсөн өдөр!
        </button>

        <button
          onClick={() => handleMood("missingMe")}
          className={`w-full py-3 rounded-full text-white text-sm transition-all border ${
            active === "missingMe"
              ? "bg-purple-600/50 border-purple-400"
              : "bg-white/5 border-white/15 hover:bg-white/10"
          }`}
        >
          🥺 чамайг санаадээн
        </button>

        <button
          onClick={() => handleMood("sad")}
          className={`w-full py-3 rounded-full text-white text-sm transition-all border ${
            active === "sad"
              ? "bg-purple-600/50 border-purple-400"
              : "bg-white/5 border-white/15 hover:bg-white/10"
          }`}
        >
          😢 гунигтай байна
        </button>

        <button
          onClick={() => handleMood("bored")}
          className={`w-full py-3 rounded-full text-white text-sm transition-all border ${
            active === "bored"
              ? "bg-purple-600/50 border-purple-400"
              : "bg-white/5 border-white/15 hover:bg-white/10"
          }`}
        >
          😴 уйдаад байна
        </button>

        <button
          onClick={() => handleMood("aboutMe")}
          className={`w-full py-3 rounded-full text-white text-sm transition-all border ${
            active === "aboutMe"
              ? "bg-purple-600/50 border-purple-400"
              : "bg-white/5 border-white/15 hover:bg-white/10"
          }`}
        >
          👀 чиний талаар мэдмээр бна
        </button>
      </div>
    </main>
  );
}