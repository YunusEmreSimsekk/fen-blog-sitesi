"use client"; // State kullanacağımız için bu eklendi

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  // Hangi menünün açık olduğunu tutan state (null ise hepsi kapalıdır)
  const [acikMenu, setAcikMenu] = useState(null);
  const heroRef = useRef(null);

  useEffect(() => {
    // Scroll veya tıklama olduğunda açık menüleri temizle
    const handleScroll = () => setAcikMenu(null);
    const handleClickOutside = (e) => {
      if (heroRef.current && !heroRef.current.contains(e.target)) {
        setAcikMenu(null);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const siniflar = [
    { seviye: 5, emoji: "🖐️", altMetin: "Ders Notları" },
    { seviye: 6, emoji: "🕕", altMetin: "Ders Notları" },
    { seviye: 7, emoji: "🧬", altMetin: "Ders Notları" },
    { seviye: 8, emoji: "🎓", altMetin: "LGS Hazırlık" },
  ];

  const materyalTurleri = [
    { ad: "Konu Anlatımı", slug: "Konu Anlatımı" },
    { ad: "Yazılı", slug: "Yazılı" },
    { ad: "Sunum", slug: "Sunum" },
  ];

  return (
    <section ref={heroRef} className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 py-12 md:py-24 bg-fen-bg relative z-20">
      
      {/* 1. SOL TARAF: Yazılar */}
      <div className="flex-1 text-center lg:text-left space-y-8 lg:pr-10 mb-16 lg:mb-0 relative z-10 w-full">
        <h1 className="text-5xl md:text-7xl font-extrabold text-fen-dark leading-tight tracking-tight">
          Bilimin <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fen-orange to-fen-yellow drop-shadow-sm">
            Renkli Hali
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
          Şeyma Hoca ile deney tüplerini ve boya fırçalarını birleştiriyoruz. 
          Ezberleyerek değil, <span className="font-semibold text-fen-orange">keşfederek</span> öğrenmeye hazır mısın?
        </p>
        
        <Link 
          href="#etkinlikler" 
          className="group inline-flex items-center gap-2 bg-fen-dark text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-fen-orange transition-all duration-300 hover:-translate-y-1"
        >
          <span>Keşfetmeye Başla</span>
          <span className="group-hover:translate-x-1 transition-transform">🚀</span>
        </Link>
      </div>

      {/* 2. SAĞ TARAF: Butonlar ve Resim */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center lg:justify-end gap-12 md:gap-10 relative z-10 w-full">
        
        {/* A) Sınıf Butonları */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-4 shrink-0 order-2 md:order-1 w-full md:w-auto px-4 md:px-0">
          {siniflar.map((item) => (
            <div key={item.seviye} className="relative w-full flex justify-center">
              
              {/* Ana Buton Görünümü - Tıklama ile state değişir */}
              <div 
                onClick={() => setAcikMenu(acikMenu === item.seviye ? null : item.seviye)}
                className={`cursor-pointer relative bg-white p-4 rounded-3xl w-full max-w-[130px] md:w-28 shadow-md transition-all duration-300 ease-out flex flex-col items-center justify-center border z-20 ${
                  acikMenu === item.seviye ? 'border-fen-orange -translate-y-1 shadow-xl' : 'border-gray-100 hover:border-fen-orange hover:-translate-y-1 hover:shadow-xl'
                }`}
              >
                <span className={`text-3xl mb-1 transition-transform duration-300 ${acikMenu === item.seviye ? 'scale-110 rotate-12' : 'hover:scale-110 hover:rotate-12'}`}>{item.emoji}</span>
                <span className="font-extrabold text-fen-dark text-lg leading-none">{item.seviye}. Sınıf</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{item.altMetin}</span>
              </div>

              {/* AÇILIR MENÜ - CSS :hover yerine acikMenu state'i ile kontrol edilir */}
              <div className={`absolute top-full left-1/2 -translate-x-1/2 md:top-1/2 md:-translate-y-1/2 md:left-auto md:right-full md:translate-x-0 mt-2 md:mt-0 md:mr-4 w-40 bg-white rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 z-[99] overflow-hidden ${
                acikMenu === item.seviye ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}>
                <div className="py-2">
                  <div className="px-4 py-1 mb-1 text-[10px] font-black text-fen-orange uppercase tracking-widest border-b border-gray-50 text-center md:text-left">
                    Materyaller
                  </div>
                  {materyalTurleri.map((tur) => (
                    <Link 
                      key={tur.ad}
                      href={`/materyaller?sinif=${item.seviye}&tur=${tur.slug}`}
                      onClick={() => setAcikMenu(null)}
                      className="block px-4 py-2 text-sm font-bold text-fen-dark hover:bg-fen-orange hover:text-white transition-colors text-center md:text-left"
                    >
                      {tur.ad}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* B) Resim */}
        <div className="relative w-64 h-64 md:w-96 md:h-96 shrink-0 order-1 md:order-2 group mt-8 md:mt-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-fen-orange to-fen-yellow rounded-[3rem] rotate-6 opacity-30 group-hover:rotate-12 transition-transform duration-500 scale-105 blur-xl"></div>
            <Image 
              src="/images/channels4_profile.jpg" 
              alt="Şeyma Hoca Logo"
              fill
              className="object-cover rounded-[3rem] shadow-2xl border-8 border-white transform -rotate-3 group-hover:rotate-0 transition-all duration-500 relative z-10"
            />
        </div>

      </div>

      {/* Arka Plan Süslemeleri */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-fen-yellow rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-fen-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

    </section>
  );
}