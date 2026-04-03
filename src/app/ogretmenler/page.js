"use client";

import { useState, useEffect } from 'react';
import { client } from '../../sanity/lib/client';

export default function Ogretmenler() {
  const [materyaller, setMateryaller] = useState([]);
  const [activeTab, setActiveTab] = useState('yazili');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMateryaller = async () => {
      // ÖNEMLİ: Dosya URL'ini almak için "asset->url" şeklinde genişletilmiş sorgu yapıyoruz
      const query = `*[_type == "teacher"] {
        _id,
        name,
        category,
        description,
        "fileUrl": uploadFile.asset->url
      }`;
      const data = await client.fetch(query, {}, { next: { revalidate: 0 } });
      setMateryaller(data);
      setLoading(false);
    };
    fetchMateryaller();
  }, []);

  const filtrelenmisListe = materyaller.filter(m => m.category === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Başlık ve Filtre Butonları (Önceki tasarımın aynısı) */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-fen-dark uppercase">
            Öğretmen <span className="text-fen-orange">Materyalleri</span>
          </h1>
          <div className="w-20 h-2 bg-fen-orange mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <button
            onClick={() => setActiveTab('yazili')}
            className={`p-8 rounded-[2rem] transition-all shadow-lg border-2 font-black text-2xl ${
              activeTab === 'yazili' ? 'bg-fen-dark border-fen-dark text-white' : 'bg-white text-gray-400'
            }`}
          >
            📝 Yazılı Örnekleri
          </button>
          <button
            onClick={() => setActiveTab('kreatif')}
            className={`p-8 rounded-[2rem] transition-all shadow-lg border-2 font-black text-2xl ${
              activeTab === 'kreatif' ? 'bg-fen-orange border-fen-orange text-white' : 'bg-white text-gray-400'
            }`}
          >
            🎨 Kreatif İçerikler
          </button>
        </div>

        {/* Liste Alanı */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-10 font-bold text-gray-400">Yükleniyor...</div>
          ) : filtrelenmisListe.length > 0 ? (
            filtrelenmisListe.map((item) => (
              <div key={item._id} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center group">
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold text-fen-dark">{item.name}</h3>
                  <p className="text-gray-500 mt-2">{item.description}</p>
                </div>
                
                {/* İndirme Butonu: fileUrl varsa gösteriyoruz */}
                {item.fileUrl ? (
                  <a 
                    href={`${item.fileUrl}?dl=`} // "?dl=" parametresi dosyanın tarayıcıda açılmak yerine direkt inmesini sağlar
                    className="mt-4 md:mt-0 bg-fen-orange text-white px-8 py-3 rounded-full font-black hover:bg-fen-dark transition-all"
                  >
                    DOSYAYI İNDİR
                  </a>
                ) : (
                  <span className="text-gray-300 italic">Dosya bulunamadı</span>
                )}
              </div>
            ))
          ) : (
            <div className="bg-white rounded-[2rem] py-20 text-center border-2 border-dashed border-gray-100 text-gray-400">
               Henüz içerik eklenmemiş.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}