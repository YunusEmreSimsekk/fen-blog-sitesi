import Image from 'next/image';
import Link from 'next/link';

export default function ProjectCard({ baslik, aciklama, resim, link }) {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
      {/* Resim Alanı */}
      <div className="relative h-56 w-full bg-gray-100 overflow-hidden">
        {resim ? (
          <Image 
            src={resim} 
            alt={baslik} 
            fill 
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500" 
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 font-medium bg-gray-50">
            <span className="text-4xl mb-2">🧪</span>
            <span>Görsel Hazırlanıyor</span>
          </div>
        )}
        {/* Resim üzerine hafif bir degrade (isteğe bağlı) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Yazı Alanı */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-fen-dark mb-2 group-hover:text-fen-orange transition-colors">
          {baslik}
        </h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
          {aciklama}
        </p>
        
        <div className="mt-auto">
          <Link 
            href={link || '#'} 
            className="inline-flex items-center gap-2 text-fen-orange font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all"
          >
            İncele 
            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}