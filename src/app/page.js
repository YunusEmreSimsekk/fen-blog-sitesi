import Link from 'next/link';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import VideoCard from '../components/VideoCard';
import { client } from '../sanity/lib/client';
import { urlFor } from '../sanity/lib/image';

export default async function Home() {
  
  // Sanity'den son 3 projeyi çekiyoruz
  // { next: { revalidate: 0 } } verinin anlık gelmesini sağlar
  const sonProjeler = await client.fetch(`
    *[_type == "project"] | order(date desc) [0...3] {
      _id,
      title,
      shortDescription,
      "slug": slug.current,
      image
    }
  `, {}, { next: { revalidate: 0 } });

  // Son 3 videoyu çekiyoruz
  const sonVideolar = await client.fetch(`
    *[_type == "video"] | order(_createdAt desc) [0...3] {
      _id,
      title,
      description,
      videoId
    }
  `, {}, { next: { revalidate: 0 } });

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />

      {/* Son Etkinlikler (Projeler) Bölümü */}
      <section id="etkinlikler" className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-fen-dark">Son Etkinliklerimiz</h2>
            <p className="text-gray-500 mt-2 text-lg">Bilim ve sanatın birleştiği atölye çalışmalarımız</p>
          </div>
          <Link href="/projeler" className="hidden md:block text-fen-orange font-bold hover:underline">
            Tümünü Gör →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sonProjeler.map((proje) => (
            <ProjectCard 
              key={proje._id}
              baslik={proje.title}
              aciklama={proje.shortDescription}
              resim={proje.image ? urlFor(proje.image).url() : null}
              link={`/projeler/${proje.slug}`} 
            />
          ))}
        </div>
      </section>

      {/* Videolar Bölümü */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto bg-white rounded-3xl shadow-sm mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-fen-dark">YouTube Videolarım 🎬</h2>
          <p className="text-gray-500 mt-2 text-lg">Deneylerimizi izleyerek keşfedin</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sonVideolar.map((video) => (
            <VideoCard 
              key={video._id}
              baslik={video.title}
              aciklama={video.description}
              videoId={video.videoId}
            />
          ))}
        </div>
      </section>
    </main>
  );
}