export default {
  name: 'teacher',
  title: 'Öğretmen Materyalleri',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Materyal / Başlık Adı',
      type: 'string',
    },
    {
      name: 'category',
      title: 'Materyal Türü',
      type: 'string',
      options: {
        list: [
          { title: 'Yazılı Örnekleri 📝', value: 'yazili' },
          { title: 'Ders İçi Kreatif İçerik 🎨', value: 'kreatif' },
        ],
        layout: 'radio',
      },
    },
    {
      name: 'description',
      title: 'Materyal Açıklaması',
      type: 'text',
    },
    {
      name: 'uploadFile', // Dosya yükleme alanı
      title: 'Dosya Yükle (PDF, DOCX, vb.)',
      type: 'file',
      options: {
        accept: '.pdf,.docx,.doc,.zip,.rar' // İzin verilen uzantılar
      }
    },
    {
      name: 'image',
      title: 'Materyal Kapak Resmi (Opsiyonel)',
      type: 'image',
      options: { hotspot: true },
    },
  ],
};