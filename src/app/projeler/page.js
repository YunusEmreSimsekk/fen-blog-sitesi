import ProjectCard from '../../components/ProjectCard';
import { client } from '../../sanity/lib/client';
import { urlFor } from '../../sanity/lib/image';

export default async function Projeler() {
  
  // Tüm projeleri en yeniden eskiye doğru çekiyoruz
  const tumProjeler = await client.fetch(`
    *[_type == "project"] | order(date desc) {
      _id,
      title,
      shortDescription,
      "slug": slug.current,
      image
    }
  `, {}, { next: { revalidate: 0 } }); // Otomatik güncelleme için kritik!

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-fen-dark">Tüm Projelerimiz 🧪</h1>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Laboratuvarımızdan çıkan renkli deneyler ve keşif çalışmaları.
          </p>
          <div className="w-24 h-1.5 bg-fen-orange mx-auto mt-6 rounded-full"></div>
        </div>

        {tumProjeler.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {tumProjeler.map((proje) => (
              <ProjectCard 
                key={proje._id}
                baslik={proje.title}
                aciklama={proje.shortDescription}
                resim={proje.image ? urlFor(proje.image).url() : null}
                link={`/projeler/${proje.slug}`}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 text-gray-400">
             Henüz proje eklenmemiş.
          </div>
        )}
      </div>
    </div>
  );
}