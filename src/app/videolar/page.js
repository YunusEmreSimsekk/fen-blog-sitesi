import VideoCard from '../../components/VideoCard';
import { client } from '../../sanity/lib/client'; // Sanity bağlantısı

export default async function Videolar() {
  
  // Sanity'den TÜM videoları çekiyoruz
  const videolar = await client.fetch(`
    *[_type == "video"] | order(_createdAt desc) {
      _id,
      title,
      description,
      videoId
    }
  `, {}, { next: { revalidate: 0 } }); // Anlık güncellenmesi için önbelleği devre dışı bıraktık

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-fen-dark">YouTube Videolarım 🎬</h1>
          <p className="text-gray-500 mt-2 text-lg">
            Deneyler, ders anlatımları ve eğlenceli bilim içerikleri.
          </p>
        </div>

        {/* Video Izgarası (Grid) */}
        {videolar.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videolar.map((video) => (
              <VideoCard 
                key={video._id} // Sanity'den gelen benzersiz ID
                baslik={video.title}
                aciklama={video.description}
                videoId={video.videoId}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            Henüz bir video eklenmemiş.
          </div>
        )}

      </div>
    </div>
  );
}