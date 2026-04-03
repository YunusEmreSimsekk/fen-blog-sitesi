import { client } from '../../../sanity/lib/client';
import { urlFor } from '../../../sanity/lib/image';
import { PortableText } from '@portabletext/react';
import Image from 'next/image';
import Link from 'next/link';

export default async function ProjeDetay({ params }) {
  // URL'deki slug'ı alıyoruz (örneğin: /projeler/yanardag-deneyi)
  const { slug } = params;

  // Sanity'den o slug'a ait olan projeyi çekiyoruz
  const proje = await client.fetch(`
    *[_type == "project" && slug.current == $slug][0] {
      title,
      longDescription,
      image,
      date
    }
  `, { slug }, { next: { revalidate: 0 } });

  // Eğer proje bulunamazsa hata göstermeyelim, şık bir mesaj verelim
  if (!proje) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-fen-dark">Proje bulunamadı. 🔬</h2>
          <Link href="/projeler" className="text-fen-orange mt-4 inline-block hover:underline">
            Tüm Projelere Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Bölümü: Büyük Resim ve Başlık */}
      <div className="relative h-[450px] w-full bg-fen-dark">
        {proje.image ? (
          <Image 
            src={urlFor(proje.image).url()} 
            alt={proje.title} 
            fill 
            className="object-cover opacity-60"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-fen-dark to-fen-orange opacity-50"></div>
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6 text-center">
          <Link href="/projeler" className="mb-4 text-sm font-bold bg-white/20 px-4 py-2 rounded-full hover:bg-white/30 transition-all">
            ← Projelere Geri Dön
          </Link>
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">{proje.title}</h1>
          <p className="mt-4 text-lg font-medium opacity-90">{proje.date}</p>
        </div>
      </div>

      {/* İçerik Bölümü */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Beyaz Kart Efekti: Yazıları resmin üzerine hafifçe bindiriyoruz */}
        <div className="bg-white p-8 md:p-12 -mt-24 relative z-10 rounded-3xl shadow-2xl border border-gray-50">
          <article className="prose prose-lg prose-orange max-w-none">
            {/* Sanity'deki zengin metni burası ekrana basar */}
            {proje.longDescription ? (
              <PortableText value={proje.longDescription} />
            ) : (
              <p className="text-gray-500 italic">Bu proje için henüz detaylı açıklama eklenmemiş.</p>
            )}
          </article>
        </div>
      </div>
    </main>
  );
}