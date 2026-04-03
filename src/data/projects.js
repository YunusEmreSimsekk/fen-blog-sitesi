// Bu dosya bizim geçici veritabanımızdır.
// Her proje için benzersiz bir "slug" (URL'de görünecek isim) tanımladık.

export const projectsData = [
    {
      id: 1,
      slug: "volkan-deneyi", // Link buna gidecek: /projeler/volkan-deneyi
      title: "Volkan Patlaması Deneyi 🌋",
      shortDescription: "Karbonat ve sirke kullanarak oluşturduğumuz renkli lavlar ile yanardağların nasıl çalıştığını öğrendik.",
      longDescription: `
        <p>Bu deneyde, asitler (sirke) ve bazlar (karbonat) arasındaki kimyasal tepkimeyi gözlemledik. Yanardağ modelimizin içine önce karbonatı, gıda boyasını ve biraz bulaşık deterjanını ekledik.</p>
        <p className="mt-4">Ardından sirkeyi döktüğümüzde, hızlı bir kimyasal reaksiyon gerçekleşti ve karbondioksit gazı açığa çıktı. Bu gaz, deterjan sayesinde köpürerek yanardağımızdan "lav" gibi taştı.</p>
        <h3 className="text-xl font-bold mt-6 mb-2">Kazanımlar:</h3>
        <ul className="list-disc list-inside ml-4">
            <li>Kimyasal tepkime kavramını öğrendik.</li>
            <li>Asit ve bazların etkileşimini gözlemledik.</li>
            <li>Gaz çıkışının nasıl basınç oluşturduğunu anladık.</li>
        </ul>
      `,
      image: "", // Şimdilik boş
      date: "10 Ekim 2023"
    },
    {
      id: 2,
      slug: "gunes-sistemi",
      title: "Güneş Sistemi Modeli 🪐",
      shortDescription: "Gezegenlerin büyüklüklerini ve güneşe olan uzaklıklarını strafor topları boyayarak modeledik.",
      longDescription: `
        <p>Uzay ünitemizde, Güneş sistemimizdeki gezegenlerin sıralanışını ve boyut farklarını anlamak için üç boyutlu bir model tasarladık. Farklı boyutlardaki strafor topları, gezegenlerin gerçek renklerine uygun olarak akrilik boyalarla boyadık.</p>
        <p className="mt-4">Güneş'i merkeze alarak, Merkür'den Neptün'e kadar tüm gezegenleri doğru sıralama ile bir tel üzerine yerleştirdik. Bu sayede hem sanatsal bir çalışma yaptık hem de astronomi bilgimizi pekiştirdik.</p>
      `,
      image: "",
      date: "15 Kasım 2023"
    },
    {
      id: 3,
      slug: "yaprak-baski",
      title: "Yaprak Baskısı Sanatı 🍂",
      shortDescription: "Doğadan topladığımız yapraklarla hücre yapısını inceledik ve sanatsal baskılar oluşturduk.",
      longDescription: `
        <p>Sonbaharda doğa yürüyüşüne çıkarak farklı ağaç türlerine ait yaprakları topladık. Önce büyüteçlerle yaprakların damar yapılarını (iletim demetlerini) inceledik.</p>
        <p className="mt-4">Daha sonra yaprakların arka yüzeyini boyayarak kağıt üzerine baskılarını aldık. Bu sayede doğanın kendi dokusunu kullanarak biyoloji ve görsel sanatları birleştiren harika eserler ortaya çıkardık.</p>
      `,
      image: "",
      date: "20 Kasım 2023"
    }
    // Diğer projeler de buraya eklenebilir...
  ];