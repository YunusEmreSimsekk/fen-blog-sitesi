"use client";

import { useEffect, useState } from 'react';
import { urlFor } from '../sanity/lib/image'; 

// Ana sayfadan "baslik" veya "title" adıyla gelse de yakalayabilmesi için hepsini ekledik
export default function VideoCard({ baslik, title, aciklama, description, videoId, kapakGorseli }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="bg-gray-100 rounded-3xl aspect-video animate-pulse"></div>;
  }

  // Gelen veriyi eşleştiriyoruz (Hangisi doluysa onu kullanır)
  const gosterilecekBaslik = baslik || title;
  const gosterilecekAciklama = aciklama || description;

  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
  
  const finalThumbnail = kapakGorseli 
    ? urlFor(kapakGorseli).url() 
    : `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full group border border-gray-100">
      
      <a 
        href={youtubeUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="relative w-full pt-[56.25%] bg-black overflow-hidden block cursor-pointer"
      >
        <img
          src={finalThumbnail}
          alt={gosterilecekBaslik}
          onError={(e) => { 
            if (!kapakGorseli) e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`; 
          }}
          className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
        />
        
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-all duration-300">
          <div className="w-16 h-16 bg-fen-orange text-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
            <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4.518 1.558a.75.75 0 01.78.033l11.25 7.5a.75.75 0 010 1.218l-11.25 7.5a.75.75 0 01-1.173-.61V2.169a.75.75 0 01.395-.611z" />
            </svg>
          </div>
        </div>
      </a>

      <div className="p-6 flex flex-col flex-grow">
        <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
          {/* Ekrana basılan değişkeni güncelledik */}
          <h3 className="text-xl font-bold text-fen-dark mb-2 uppercase tracking-tight group-hover:text-fen-orange transition-colors">
            {gosterilecekBaslik}
          </h3>
        </a>
        {/* Ekrana basılan değişkeni güncelledik */}
        <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed mb-4">
          {gosterilecekAciklama}
        </p>
        
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <a 
            href={youtubeUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[10px] font-black text-fen-orange uppercase tracking-widest hover:underline"
          >
            YOUTUBE'DA İZLE ↗
          </a>
          <span className="text-xs text-gray-400">Fen Sanatı</span>
        </div>
      </div>
    </div>
  );
}