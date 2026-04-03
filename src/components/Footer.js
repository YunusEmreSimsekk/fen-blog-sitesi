import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-fen-dark text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Sol Taraf: Logo ve İsim */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-fen-orange">🧪 FEN SANATI</h2>
          <p className="text-sm text-gray-400 mt-1">
            Şeyma Hoca ile Bilim ve Sanatın Buluşma Noktası
          </p>
        </div>

        {/* Orta Taraf: Linkler */}
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-fen-yellow transition-colors">Ana Sayfa</Link>
          <Link href="/projeler" className="hover:text-fen-yellow transition-colors">Projeler</Link>
          <Link href="/videolar" className="hover:text-fen-yellow transition-colors">Videolar</Link>
        </div>

        {/* Sağ Taraf: Telif Hakkı */}
        <div className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Tüm Hakları Saklıdır.
        </div>
        
      </div>
    </footer>
  );
}