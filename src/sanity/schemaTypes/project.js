// src/sanity/schemaTypes/project.js
export default {
  name: 'project',
  title: 'Etkinlikler ve Projeler',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Proje Başlığı',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'URL Uzantısı (Slug)',
      type: 'slug',
      options: {
        source: 'title', // Başlığa göre otomatik oluşturur
        maxLength: 96,
      },
    },
    {
      name: 'shortDescription',
      title: 'Kısa Açıklama',
      description: 'Kart üzerinde görünecek özet bilgi.',
      type: 'string',
    },
    {
      name: 'longDescription',
      title: 'Detaylı İçerik',
      description: 'Proje sayfasında görünecek uzun metin.',
      type: 'array', 
      of: [{type: 'block'}] // Zengin metin editörü (Kalın, italik, liste vb.)
    },
    {
      name: 'image',
      title: 'Proje Görseli',
      type: 'image',
      options: {
        hotspot: true, // Görselin önemli kısmını kırpmayı sağlar
      },
    },
    {
      name: 'date',
      title: 'Etkinlik Tarihi',
      type: 'date',
    },
  ],
}