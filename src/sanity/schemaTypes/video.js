export default {
  name: 'video',
  title: 'Ders Videoları',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Video Başlığı',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Kısa Açıklama',
      type: 'text',
    },
    {
      name: 'videoId',
      title: 'YouTube Video ID',
      description: 'YouTube linkindeki v= kısmından sonraki kod (Örn: dQw4w9WgXcQ)',
      type: 'string',
    },
    // YENİ EKLENEN ALAN
    {
      name: 'kapakGorseli',
      title: 'Kapak Görseli (Thumbnail)',
      description: 'YouTube görseli yerine görünecek yüksek kaliteli resim.',
      type: 'image',
      options: {
        hotspot: true, // Resmi panelden kırpmana yarar
      },
    },
    {
      name: 'classLevel',
      title: 'Sınıf Seviyesi',
      type: 'number',
      options: {
        list: [5, 6, 7, 8]
      }
    }
  ],
}