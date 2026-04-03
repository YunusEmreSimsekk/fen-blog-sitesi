"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  
  // Navbar'ın dışına tıklanıp tıklanmadığını anlamak için bir referans oluşturuyoruz
  const navRef = useRef(null);

  useEffect(() => {
    // Scroll (kaydırma) durumunda menüyü kapat
    const handleScroll = () => {
      if (isMenuOpen) setIsMenuOpen(false);
    };

    // Navbar dışında bir yere tıklandığında menüyü kapat
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    // Dinleyicileri ekle
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside); // Mobilde dokunma için

    // Component kapandığında dinleyicileri temizle (Performans için)
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <nav ref={navRef} className="relative flex justify-between items-center px-6 md:px-12 py-4 bg-white shadow-sm sticky top-0 z-50">
      
      {/* 1. Logo */}
      <Link href="/" className="text-2xl font-bold text-fen-orange flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer z-10">
        🧪 <span className="text-fen-dark">FEN</span> SANATI
      </Link>

      {/* 2. Menü Linkleri (Masaüstü) */}
      <ul className="hidden md:flex gap-8 font-medium text-fen-dark absolute left-1/2 transform -translate-x-1/2">
        <li className="hover:text-fen-orange transition-colors"><Link href="/">Ana Sayfa</Link></li>
        <li className="hover:text-fen-orange transition-colors"><Link href="/projeler">Projeler</Link></li>
        <li className="hover:text-fen-orange transition-colors"><Link href="/videolar">Videolar</Link></li>
        <li className="hover:text-fen-orange transition-colors"><Link href="/ogretmenler">Öğretmenler</Link></li>
        <li className="hover:text-fen-orange transition-colors"><Link href="/materyaller">Materyaller</Link></li>
        <li className="hover:text-fen-orange transition-colors"><Link href="/hakkinda">Hakkında</Link></li>
        <li className="hover:text-fen-orange transition-colors"><Link href="/iletisim">İletişim</Link></li>
      </ul>

      {/* 3. Sosyal Medya İkonları (Masaüstü) */}
      <div className="hidden md:flex items-center gap-4 z-10">
        <Link href="https://www.instagram.com/fensanatii/" target="_blank" className="text-gray-500 hover:text-[#E1306C] transition-colors" aria-label="Instagram">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.53c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" /></svg>
        </Link>
        <Link href="https://www.youtube.com/@fensanatii" target="_blank" className="text-gray-500 hover:text-[#FF0000] transition-colors" aria-label="YouTube">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
        </Link>
      </div>

      {/* 4. Mobil Menü Butonu */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-20 focus:outline-none"
        aria-label="Menüyü aç/kapat"
      >
        <span className={`block w-6 h-0.5 bg-fen-orange transition-transform duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-fen-orange transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
        <span className={`block w-6 h-0.5 bg-fen-orange transition-transform duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>

      {/* 5. Mobil Menü İçeriği */}
      <div 
        className={`absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 md:hidden flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <ul className="flex flex-col items-start px-8 gap-5 text-lg font-bold text-fen-dark">
          <li className="w-full"><Link href="/" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">Ana Sayfa</Link></li>
          <li className="w-full"><Link href="/projeler" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">Projeler</Link></li>
          <li className="w-full"><Link href="/videolar" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">Videolar</Link></li>
          <li className="w-full"><Link href="/ogretmenler" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">Öğretmenler</Link></li>
          <li className="w-full"><Link href="/materyaller" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">Materyaller</Link></li>
          <li className="w-full"><Link href="/hakkinda" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">Hakkında</Link></li>
          <li className="w-full"><Link href="/iletisim" onClick={closeMenu} className="block w-full hover:text-fen-orange transition-colors">İletişim</Link></li>
        </ul>
        <div className="w-full px-8 mt-6 mb-4"><div className="h-px w-full bg-gray-100"></div></div>
        <div className="flex gap-6 px-8">
           <Link href="https://www.instagram.com/fensanatii/" target="_blank" className="text-gray-400 hover:text-[#E1306C]"><svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.53c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" /></svg></Link>
           <Link href="https://www.youtube.com/@fensanatii" target="_blank" className="text-gray-400 hover:text-[#FF0000]"><svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg></Link>
        </div>
      </div>
    </nav>
  );
}