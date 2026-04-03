import Image from 'next/image';
import Link from 'next/link';

export default function Hakkinda() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. Üst Başlık Alanı (Turuncu Arka Plan) */}
      <div className="bg-gradient-to-r from-fen-orange to-fen-yellow py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Biz Kimiz?</h1>
        <p className="text-xl opacity-90 max-w-2xl mx-auto">
          Bilimin sadece formüllerden ibaret olmadığını, sanatla birleştiğinde nasıl renkli bir dünyaya dönüştüğünü keşfedin.
        </p>
      </div>

      {/* 2. Şeyma Hoca & Hikaye Bölümü */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Sol Taraf: Görsel */}
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
               {/* Buraya Şeyma Hoca'nın fotoğrafı gelecek. Şimdilik logoyu koyuyoruz */}
               <Image 
                 src="/images/channels4_profile.jpg" 
                 alt="Şeyma Hoca" 
                 fill 
                 className="object-cover"
               />
            </div>
            {/* Dekoratif Arka Plan Daireleri */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-fen-yellow rounded-full opacity-20 -z-10"></div>
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-fen-orange rounded-full opacity-20 -z-10"></div>
          </div>

          {/* Sağ Taraf: Yazı */}
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-fen-dark">
              Merhaba, Ben <span className="text-fen-orange">Şeyma Hoca!</span> 👋
            </h2>
            <div className="text-gray-600 space-y-4 leading-relaxed text-lg">
              <p>
                Fen Bilimleri öğretmeni olarak yıllardır öğrencilerime sadece ders anlatmıyor, onlara bilimi <strong>uygulayarak ve üreterek</strong> öğretiyorum.
              </p>
              <p>
                <strong>"Fen Sanatı"</strong> projesi, klasik laboratuvar ortamını bir sanat atölyesine dönüştürme hayaliyle başladı. Bir deney tüpünün içindeki reaksiyonun estetiğini, bir yaprağın damarlarındaki kusursuz geometiyi fark ettiğimizde, öğrenme kalıcı hale geliyor.
              </p>
              <p>
                Amacımız; sorgulayan, tasarlayan ve doğayı seven nesiller yetiştirmek. Burada hata yapmaktan korkmuyoruz, çünkü bilimde her hata yeni bir keşiftir!
              </p>
            </div>

            {/* İstatistikler (Opsiyonel ama havalı durur) */}
            <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <span className="block text-3xl font-bold text-fen-orange">5+</span>
                    <span className="text-sm text-gray-500">Yıl Deneyim</span>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <span className="block text-3xl font-bold text-blue-500">100+</span>
                    <span className="text-sm text-gray-500">Renkli Deney</span>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                    <span className="block text-3xl font-bold text-purple-500">∞</span>
                    <span className="text-sm text-gray-500">Merak</span>
                </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Vizyon / Neler Yapıyoruz? */}
      <div className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-fen-dark mb-12">Neden Fen Sanatı?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Kutu 1 */}
                <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-5xl mb-4">🧪</div>
                    <h3 className="text-xl font-bold mb-3">Deneyerek Öğrenme</h3>
                    <p className="text-gray-500">Kitaptan okumak yetmez; karıştırırız, patlatırız (güvenli bir şekilde!) ve gözlemleriz.</p>
                </div>
                 {/* Kutu 2 */}
                 <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-5xl mb-4">🎨</div>
                    <h3 className="text-xl font-bold mb-3">Disiplinlerarası Yaklaşım</h3>
                    <p className="text-gray-500">STEAM (Bilim, Teknoloji, Mühendislik, Sanat, Matematik) modelini benimsiyoruz.</p>
                </div>
                 {/* Kutu 3 */}
                 <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-5xl mb-4">🌱</div>
                    <h3 className="text-xl font-bold mb-3">Doğa Sevgisi</h3>
                    <p className="text-gray-500">Her çalışmamızda doğaya saygıyı ve sürdürülebilirliği ön planda tutarız.</p>
                </div>
            </div>
        </div>
      </div>

      {/* 4. Çağrı (Call to Action) */}
      <div className="text-center py-20 px-6">
        <h2 className="text-3xl font-bold text-fen-dark mb-6">Siz de bu renkli dünyaya katılın!</h2>
        <Link href="/iletisim" className="inline-block bg-fen-dark text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors">
            İletişime Geçin
        </Link>
      </div>

    </div>
  );
}