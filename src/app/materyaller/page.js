'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { client } from '../../sanity/lib/client'; // Sanity bağlantısı eklendi

function MateryallerIcerik() {
  const searchParams = useSearchParams();
  const urlSinif = searchParams.get('sinif');
  const urlTur = searchParams.get('tur');

  const baslangicSinifi = urlSinif ? parseInt(urlSinif) : "Tümü";
  const baslangicTuru = urlTur || "Tümü";

  const [materials, setMaterials] = useState([]); // Sanity'den gelecek veriler
  const [loading, setLoading] = useState(true); // Yüklenme durumu
  const [secilenSinif, setSecilenSinif] = useState(baslangicSinifi);
  const [secilenTur, setSecilenTur] = useState(baslangicTuru);

  // 1. Sanity'den Verileri Çek
  useEffect(() => {
    async function fetchMaterials() {
      try {
        setLoading(true);
        // GROQ sorgusu: Materyalleri ve dosya URL'lerini getirir
        const data = await client.fetch(`
          *[_type == "material"] {
            _id,
            title,
            description,
            classLevel,
            category,
            type,
            date,
            "fileUrl": file.asset->url,
            "size": file.asset->size
          }
        `);
        setMaterials(data);
      } catch (error) {
        console.error("Materyaller çekilirken hata oluştu:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMaterials();
  }, []);

  // URL parametreleri değiştiğinde state'i güncelle
  useEffect(() => {
    const sinif = searchParams.get('sinif');
    const tur = searchParams.get('tur');
    if (sinif) setSecilenSinif(parseInt(sinif));
    if (tur) setSecilenTur(tur);
  }, [searchParams]);

  // 2. Filtreleme Mantığı (Sanity'den gelen veri üzerinde)
  const filtrelenmisListe = materials.filter((item) => {
    const sinifUyumu = secilenSinif === "Tümü" || item.classLevel === secilenSinif;
    const turUyumu = secilenTur === "Tümü" || item.category === secilenTur;
    return sinifUyumu && turUyumu;
  });

  const siniflar = [5, 6, 7, 8];
  const turler = ["Konu Anlatımı", "Yazılı", "Sunum"];

  // Dosya boyutunu okunabilir formata çeviren yardımcı fonksiyon
  const formatBytes = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (loading) return <div className="text-center py-20 font-bold text-fen-dark">Materyaller yükleniyor...</div>;

  return (
    <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-fen-dark">Ders Materyalleri</h1>
          <p className="text-gray-500 mt-2 text-lg">
            Sınıfına ve materyal türüne göre filtreleyerek aradığın kaynağı hemen bul.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
            {/* Sınıf Filtreleri */}
            <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Sınıf Seviyesi</h3>
                <div className="flex flex-wrap gap-3">
                    <button 
                        onClick={() => setSecilenSinif("Tümü")}
                        className={`px-5 py-2 rounded-full font-bold transition-all ${secilenSinif === "Tümü" ? "bg-fen-orange text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                    >
                        Tümü
                    </button>
                    {siniflar.map((sinif) => (
                        <button 
                            key={sinif}
                            onClick={() => setSecilenSinif(sinif)}
                            className={`px-5 py-2 rounded-full font-bold transition-all ${secilenSinif === sinif ? "bg-fen-orange text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                        >
                            {sinif}. Sınıf
                        </button>
                    ))}
                </div>
            </div>

            {/* Materyal Türü Filtreleri */}
            <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Materyal Türü</h3>
                <div className="flex flex-wrap gap-3">
                    <button 
                        onClick={() => setSecilenTur("Tümü")}
                        className={`px-5 py-2 rounded-full font-bold transition-all ${secilenTur === "Tümü" ? "bg-blue-500 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                    >
                        Tümü
                    </button>
                    {turler.map((tur) => (
                        <button 
                            key={tur}
                            onClick={() => setSecilenTur(tur)}
                            className={`px-5 py-2 rounded-full font-bold transition-all ${secilenTur === tur ? "bg-blue-500 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                        >
                            {tur}
                        </button>
                    ))}
                </div>
            </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            {filtrelenmisListe.length > 0 ? (
                filtrelenmisListe.map((item) => (
                    <div key={item._id} className="p-6 border-b last:border-b-0 border-gray-100 hover:bg-gray-50 transition-colors flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 animate-fade-in">
                        <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0 
                            ${item.type === 'PDF' ? 'bg-red-500' : item.type === 'TEST' ? 'bg-purple-500' : 'bg-blue-500'}`}>
                            {item.type}
                        </div>

                        <div className="flex-grow">
                            <div className="flex gap-2 mb-1">
                                <span className="text-xs font-bold bg-orange-100 text-orange-600 px-2 py-1 rounded">{item.classLevel}. Sınıf</span>
                                <span className="text-xs font-bold bg-blue-100 text-blue-600 px-2 py-1 rounded">{item.category}</span>
                            </div>
                            <h3 className="text-lg font-bold text-fen-dark">{item.title}</h3>
                            <p className="text-gray-500 text-sm mb-2">{item.description}</p>
                            <div className="flex gap-3 text-xs text-gray-400 font-medium">
                                <span>📅 {item.date || "Tarih Belirtilmedi"}</span>
                                <span>💾 {formatBytes(item.size)}</span>
                            </div>
                        </div>

                        <Link 
                            href={`${item.fileUrl}?dl=`} 
                            target="_blank" 
                            className="bg-gray-100 text-fen-dark hover:bg-fen-orange hover:text-white px-6 py-3 rounded-lg font-bold transition-all text-sm shrink-0 flex items-center gap-2"
                        >
                            ⬇️ İndir
                        </Link>
                    </div>
                ))
            ) : (
                <div className="p-12 text-center text-gray-400">
                    <p>Bu kriterlere uygun materyal bulunamadı.</p>
                </div>
            )}
        </div>
    </div>
  );
}

export default function Materyaller() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <Suspense fallback={<div className="text-center p-10 font-bold">Yükleniyor...</div>}>
        <MateryallerIcerik />
      </Suspense>
    </div>
  );
}